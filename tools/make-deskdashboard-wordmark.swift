// DeskDashboard wordmark, drawn from scratch. Every letter fills a perfect square and is drawn as one
// even stroke along straight lines, with small rounded corners like the dashboard's widget cards and square
// ends, so the word reads as a clean row of modules. "DESK" in green, "DASHBOARD" in ink.
// Usage: swift make-deskdashboard-wordmark.swift <output folder> [stroke] [gap] [corner]
//   stroke: stroke width as a fraction of the letter's square (default 0.11)
//   gap:    space between letters as a fraction of the square (default 0.22)
//   corner: outer corner radius as a fraction of the square (default 0.14)
// Writes DeskDashboard-wordmark(.svg/.png) for light backgrounds and -onDark for dark ones (PNG at 2x).
import AppKit

let args = CommandLine.arguments
let unit: CGFloat = 200
let t: CGFloat = args.count > 2 ? CGFloat(Double(args[2])!) : 0.11
let gap: CGFloat = args.count > 3 ? CGFloat(Double(args[3])!) : 0.22
let R: CGFloat = args.count > 4 ? CGFloat(Double(args[4])!) : 0.14  // outer corners, like a widget card
let r: CGFloat = R * 0.5                                             // inner corners and steps

// Centre-line coordinates inside the square (stroke edges then touch 0 and 1).
let L = t / 2, Rt = 1 - t / 2, B = t / 2, T = 1 - t / 2, M: CGFloat = 0.5

/// A stroke path through points, each interior corner rounded by its own radius.
struct Stroke { let pts: [CGPoint]; let radii: [CGFloat]; let closed: Bool }
func p(_ x: CGFloat, _ y: CGFloat) -> CGPoint { CGPoint(x: x, y: y) }
func open(_ pts: [CGPoint], _ radii: [CGFloat]) -> Stroke { Stroke(pts: pts, radii: radii, closed: false) }
func closed(_ pts: [CGPoint], _ radii: [CGFloat]) -> Stroke { Stroke(pts: pts, radii: radii, closed: true) }
func line(_ a: CGPoint, _ b: CGPoint) -> Stroke { Stroke(pts: [a, b], radii: [0, 0], closed: false) }

let glyphs: [Character: [Stroke]] = [
    "O": [closed([p(L, B), p(L, T), p(Rt, T), p(Rt, B)], [R, R, R, R])],
    // D: small corners on the left, big round ones on the right.
    "D": [closed([p(L, B), p(L, T), p(Rt, T), p(Rt, B)], [r, r, R * 2, R * 2])],
    "E": [open([p(Rt, T), p(L, T), p(L, B), p(Rt, B)], [0, R, R, 0]), line(p(L, M), p(0.78, M))],
    "S": [open([p(Rt, T), p(L, T), p(L, M), p(Rt, M), p(Rt, B), p(L, B)], [0, R, r, r, R, 0])],
    // K: stem, and two straight arms from its middle out to the top-right and bottom-right corners.
    "K": [line(p(L, B), p(L, T)), line(p(L + t * 0.4, M), p(1.05, 1.05)), line(p(L + t * 0.4, M), p(1.05, -0.05))],
    "A": [open([p(L, B), p(L, T), p(Rt, T), p(Rt, B)], [0, R, R, 0]), line(p(L, M), p(Rt, M))],
    "H": [line(p(L, B), p(L, T)), line(p(Rt, B), p(Rt, T)), line(p(L, M), p(Rt, M))],
    // B: square-ish corners on the left like D, round ones on the right, and a middle bar.
    "B": [closed([p(L, B), p(L, T), p(Rt, T), p(Rt, B)], [r, r, R, R]), line(p(L, M), p(Rt - t / 2, M))],
    // R: a rounded top box, then one straight leg from the bowl down to the bottom-right corner.
    "R": [open([p(L, B), p(L, T), p(Rt, T), p(Rt, M), p(L, M)], [0, R, R * 0.75, r, 0]),
          line(p(0.45, M - t * 0.35), p(1.04, -0.06))],
]

/// Builds a centre-line path with rounded corners (arcs tangent to both segments).
func centreLine(_ s: Stroke) -> CGPath {
    let path = CGMutablePath(), n = s.pts.count
    if s.closed {
        let start = CGPoint(x: (s.pts[n - 1].x + s.pts[0].x) / 2, y: (s.pts[n - 1].y + s.pts[0].y) / 2)
        path.move(to: start)
        for i in 0..<n { path.addArc(tangent1End: s.pts[i], tangent2End: s.pts[(i + 1) % n], radius: s.radii[i]) }
        path.closeSubpath()
    } else {
        path.move(to: s.pts[0])
        for i in 1..<(n - 1) { path.addArc(tangent1End: s.pts[i], tangent2End: s.pts[i + 1], radius: s.radii[i]) }
        path.addLine(to: s.pts[n - 1])
    }
    return path
}

func hex(_ s: String) -> CGColor {
    let v = UInt32(s.dropFirst(), radix: 16)!
    return CGColor(srgbRed: CGFloat((v >> 16) & 255) / 255, green: CGFloat((v >> 8) & 255) / 255, blue: CGFloat(v & 255) / 255, alpha: 1)
}
func svgHex(_ c: CGColor) -> String {
    let p = c.components!
    return String(format: "#%02X%02X%02X", Int(round(p[0] * 255)), Int(round(p[1] * 255)), Int(round(p[2] * 255)))
}
struct Palette { let name: String; let desk: CGColor; let dash: CGColor }
let palettes = [
    Palette(name: "", desk: hex("#2B7A57"), dash: hex("#0E3225")),
    Palette(name: "-onDark", desk: hex("#6FD3A0"), dash: hex("#EAF4EF")),
]

// Outline every stroke (round caps and joins), merge per word.
var roles: [CGMutablePath] = [CGMutablePath(), CGMutablePath()]
var x: CGFloat = 0
for (i, word) in ["DESK", "DASHBOARD"].enumerated() {
    for ch in word {
        var tr = CGAffineTransform(translationX: x, y: 0).scaledBy(x: unit, y: unit)
        var letter = CGPath(rect: .zero, transform: nil)
        for s in glyphs[ch]! {
            let outline = centreLine(s).copy(strokingWithWidth: t, lineCap: .square, lineJoin: .round, miterLimit: 10)
            letter = letter.union(outline.copy(using: &tr)!)
        }
        letter = letter.intersection(CGPath(rect: CGRect(x: x, y: 0, width: unit, height: unit), transform: nil))
        roles[i].addPath(letter)
        x += unit * (1 + gap)
    }
}
let width = x - unit * gap

func svgPath(_ p: CGPath) -> String {
    var d = ""
    func f(_ v: CGFloat) -> String { String(format: "%.1f", v) }
    p.applyWithBlock { e in
        let pts = e.pointee.points
        switch e.pointee.type {
        case .moveToPoint: d += "M\(f(pts[0].x)) \(f(pts[0].y))"
        case .addLineToPoint: d += "L\(f(pts[0].x)) \(f(pts[0].y))"
        case .addQuadCurveToPoint: d += "Q\(f(pts[0].x)) \(f(pts[0].y)) \(f(pts[1].x)) \(f(pts[1].y))"
        case .addCurveToPoint: d += "C\(f(pts[0].x)) \(f(pts[0].y)) \(f(pts[1].x)) \(f(pts[1].y)) \(f(pts[2].x)) \(f(pts[2].y))"
        case .closeSubpath: d += "Z"
        @unknown default: break
        }
    }
    return d
}

let out = URL(fileURLWithPath: args[1])
try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)
let pad = unit * 0.1, w = width + pad * 2, h = unit + pad * 2
for pal in palettes {
    var s = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \(Int(ceil(w))) \(Int(ceil(h)))\" width=\"\(Int(ceil(w)))\" height=\"\(Int(ceil(h)))\">\n"
    s += "<g transform=\"translate(\(pad) \(pad + unit)) scale(1 -1)\">\n"
    s += "<path fill=\"\(svgHex(pal.desk))\" d=\"\(svgPath(roles[0]))\"/>\n<path fill=\"\(svgHex(pal.dash))\" d=\"\(svgPath(roles[1]))\"/>\n"
    s += "</g>\n</svg>\n"
    try! s.write(to: out.appendingPathComponent("DeskDashboard-wordmark\(pal.name).svg"), atomically: true, encoding: .utf8)

    let scale: CGFloat = 2
    let ctx = CGContext(data: nil, width: Int(ceil(w * scale)), height: Int(ceil(h * scale)), bitsPerComponent: 8, bytesPerRow: 0,
                        space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
    ctx.scaleBy(x: scale, y: scale); ctx.translateBy(x: pad, y: pad)
    for (i, p) in roles.enumerated() { ctx.addPath(p); ctx.setFillColor(i == 0 ? pal.desk : pal.dash); ctx.fillPath() }
    let dest = CGImageDestinationCreateWithURL(out.appendingPathComponent("DeskDashboard-wordmark\(pal.name).png") as CFURL, "public.png" as CFString, 1, nil)!
    CGImageDestinationAddImage(dest, ctx.makeImage()!, nil)
    CGImageDestinationFinalize(dest)
}
print("wrote DeskDashboard wordmarks to \(out.path)")
