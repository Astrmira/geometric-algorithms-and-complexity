module

public import EpsNetsAnalysis.Transversals.Remaining.KissPositive

@[expose] public section
namespace EpsNets3D.Transversals.Kissing
open Finset Nav
open scoped Classical
noncomputable section

-- 将三维球面核按方位角的各阶项拆开，余下等式是三元多项式恒等式。
set_option maxHeartbeats 4500000

def leg1 (t : ℝ) := (1) * (t)

theorem pos1 : Positive (fun x y w => leg1 (w+x*y)) := by
  have eq : (fun x y w => leg1 (w+x*y)) = (fun x y w =>
      term (1) (fun t => t) 0 x y w +
      term (1) (fun _ => 1) 1 x y w) := by
    funext x y w
    simp only [term,leg1,wave]
    ring
  rw [eq]
  repeat' first | apply Positive.add | exact positive (by norm_num) _ _

def leg2 (t : ℝ) := (1/2) * (3*t^2 - 1)

theorem pos2 : Positive (fun x y w => leg2 (w+x*y)) := by
  have eq : (fun x y w => leg2 (w+x*y)) = (fun x y w =>
      term (1/4) (fun t => 3*t^2 - 1) 0 x y w +
      term (3) (fun t => t) 1 x y w +
      term (3/4) (fun _ => 1) 2 x y w) := by
    funext x y w
    simp only [term,leg2,wave]
    ring
  rw [eq]
  repeat' first | apply Positive.add | exact positive (by norm_num) _ _

def leg3 (t : ℝ) := (1/2) * (5*t^3 - 3*t)

theorem pos3 : Positive (fun x y w => leg3 (w+x*y)) := by
  have eq : (fun x y w => leg3 (w+x*y)) = (fun x y w =>
      term (1/4) (fun t => 5*t^3 - 3*t) 0 x y w +
      term (3/8) (fun t => 5*t^2 - 1) 1 x y w +
      term (15/4) (fun t => t) 2 x y w +
      term (5/8) (fun _ => 1) 3 x y w) := by
    funext x y w
    simp only [term,leg3,wave]
    ring
  rw [eq]
  repeat' first | apply Positive.add | exact positive (by norm_num) _ _

def leg4 (t : ℝ) := (1/8) * (35*t^4 - 30*t^2 + 3)

theorem pos4 : Positive (fun x y w => leg4 (w+x*y)) := by
  have eq : (fun x y w => leg4 (w+x*y)) = (fun x y w =>
      term (1/64) (fun t => 35*t^4 - 30*t^2 + 3) 0 x y w +
      term (5/8) (fun t => 7*t^3 - 3*t) 1 x y w +
      term (5/16) (fun t => 7*t^2 - 1) 2 x y w +
      term (35/8) (fun t => t) 3 x y w +
      term (35/64) (fun _ => 1) 4 x y w) := by
    funext x y w
    simp only [term,leg4,wave]
    ring
  rw [eq]
  repeat' first | apply Positive.add | exact positive (by norm_num) _ _

def leg5 (t : ℝ) := (1/8) * (63*t^5 - 70*t^3 + 15*t)

theorem pos5 : Positive (fun x y w => leg5 (w+x*y)) := by
  have eq : (fun x y w => leg5 (w+x*y)) = (fun x y w =>
      term (1/64) (fun t => 63*t^5 - 70*t^3 + 15*t) 0 x y w +
      term (15/64) (fun t => 21*t^4 - 14*t^2 + 1) 1 x y w +
      term (105/16) (fun t => 3*t^3 - t) 2 x y w +
      term (35/128) (fun t => 9*t^2 - 1) 3 x y w +
      term (315/64) (fun t => t) 4 x y w +
      term (63/128) (fun _ => 1) 5 x y w) := by
    funext x y w
    simp only [term,leg5,wave]
    ring
  rw [eq]
  repeat' first | apply Positive.add | exact positive (by norm_num) _ _

def leg9 (t : ℝ) := (1/128) * (12155*t^9 - 25740*t^7 + 18018*t^5 - 4620*t^3 + 315*t)

theorem pos9 : Positive (fun x y w => leg9 (w+x*y)) := by
  have eq : (fun x y w => leg9 (w+x*y)) = (fun x y w =>
      term (1/16384) (fun t => 12155*t^9 - 25740*t^7 + 18018*t^5 - 4620*t^3 + 315*t) 0 x y w +
      term (45/16384) (fun t => 2431*t^8 - 4004*t^6 + 2002*t^4 - 308*t^2 + 7) 1 x y w +
      term (495/2048) (fun t => 221*t^7 - 273*t^5 + 91*t^3 - 7*t) 2 x y w +
      term (1155/8192) (fun t => 221*t^6 - 195*t^4 + 39*t^2 - 1) 3 x y w +
      term (45045/4096) (fun t => 17*t^5 - 10*t^3 + t) 4 x y w +
      term (1287/8192) (fun t => 85*t^4 - 30*t^2 + 1) 5 x y w +
      term (2145/2048) (fun t => 17*t^3 - 3*t) 6 x y w +
      term (6435/32768) (fun t => 17*t^2 - 1) 7 x y w +
      term (109395/16384) (fun t => t) 8 x y w +
      term (12155/32768) (fun _ => 1) 9 x y w) := by
    funext x y w
    simp only [term,leg9,wave]
    ring
  rw [eq]
  repeat' first | apply Positive.add | exact positive (by norm_num) _ _

end
end EpsNets3D.Transversals.Kissing
