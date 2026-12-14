module

public import EpsNetsAnalysis.Transversals.Precision.Model

@[expose] public section

namespace EpsNets3D.Transversals.Precision
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology BinaryGrid
variable {α ρ : Type} {b m n N d q k L : ℕ} {s t u x y : ℝ}


def onParabola (b : ℕ) (p : ℝ × ℝ × ℝ) := cylinder p ∧ ShortTriple b p
def localSite (d : ℕ) := ballPoint d (1/2) (fine d)
def localQuery (d : ℕ) (q : Cell) :=
  cap (1/2) (fine d) (A d q.1) (v d q.2) (by constructor <;> norm_num) (v_range ..)

theorem point_bits (d : ℕ) (r : Label) : Coord (budget 0 d) (localSite d r) :=
  lift_bits (m:=0) (by simpa using Bits.neg 1) _ _

theorem test_bits (d : ℕ) (q : Cell) : Coeff (budget 0 d) (localQuery d q) :=
  cap_bits (m:=0) (by simpa using Bits.neg 1) _ _ _

def ballY (d : ℕ) (q : Cell) (r : Label) :=
  let p := localSite d r
  let Q := localQuery d q
  Q.rSq - (p.2.1-Q.cy)^2 - (p.2.2-Q.cz)^2

theorem room (d : ℕ) : 10*budget 0 d + 8 ≤ length d := by
  unfold budget length
  have a : 0 < 8^d := by positivity
  omega

theorem ball_width (d : ℕ) (q : Cell) (r : Label) :
    Bits (length d) (ballY d q r) := by
  obtain ⟨_,b,c⟩ := point_bits d r
  obtain ⟨_,u,v,h⟩ := test_bits d q
  exact ((h.sub ((b.sub u).pow 2)).sub ((c.sub v).pow 2)).mono (by have := room d;omega)

theorem sign_power (d : ℕ) (q : Cell) (r : Label) :
    power (localQuery d q) (localSite d r) =
    ((localSite d r).1-(localQuery d q).cx)^2-ballY d q r := by
  simp only [power,ballY]
  ring

def ballTable (d : ℕ) :
    Table ContinuousBall3.contains onParabola ballBits d (length d) where
  point r z := ((localSite d r).1+z,(localSite d r).2)
  test q a := {localQuery d q with cx:=(localQuery d q).cx+a}
  read := Prod.fst
  X r := (localSite d r).1
  A q := (localQuery d q).cx
  Y := ballY d
  abscissa := by intros;rfl
  test_iff := by
    intro q r a z
    simp only [contains_power,power,ballY]
    constructor <;> intro h <;> linarith only [h]
  xbits r := (point_bits d r).1.mono (by have := room d;omega)
  abits q := (test_bits d q).1.mono (by have := room d;omega)
  ybits := ball_width d
  left := by
    intro r hr q hq g
    have e : power (localQuery d q) (localSite d r) < 0 :=
      (ball_signs hr hq (by constructor <;> norm_num) (fine_small d).1 (fine_safe d q r)).1 g
    rwa [sign_power,sub_neg] at e
  right := by
    intro r hr q hq g
    have e : 0 < power (localQuery d q) (localSite d r) :=
      (ball_signs hr hq (by constructor <;> norm_num) (fine_small d).1 (fine_safe d q r)).2 g
    rwa [sign_power,sub_pos] at e
  point_ok := by
    intro r b n a z h
    have := room d
    obtain ⟨s,u,v⟩ := point_bits d r
    exact ⟨on_cylinder d (1/2) (fine d) r,short_of_bits (s.add z) (by omega),
      short_of_bits u (by omega),short_of_bits v (by omega)⟩
  test_ok := by
    intro q b n a z h
    have := room d
    obtain ⟨s,u,v,r⟩ := test_bits d q
    exact ⟨short_of_bits (s.add z) (by omega),short_of_bits u (by omega),
      short_of_bits v (by omega),short_of_bits r (by omega)⟩

end
end EpsNets3D.Transversals.Precision
