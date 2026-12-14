module

public import EpsNetsAnalysis.Transversals.Precision.Model

@[expose] public section

namespace EpsNets3D.Transversals.Precision
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology BinaryGrid
variable {α ρ : Type} {b m n N d q k L : ℕ} {s t u x y : ℝ}


def ovalY (d : ℕ) (q : Cell) (r : Label) :=
  2*v d q.2*(Y d r ^ 2) - (v d q.2)^2*(Y d r ^ 2)^2

theorem oval_width (d : ℕ) (q : Cell) (r : Label) :
    Bits (length d) (ovalY d q r) := by
  have v := v_bits d q.2
  have a := (Y_bits d r).pow 2
  have p : 0 < 8^d := by positivity
  exact (((Bits.two.mul v).mul a).sub ((v.pow 2).mul (a.pow 2))).mono (by unfold length;omega)

def ovalTable (d : ℕ) : Table Oval.test ShortPair ovalBits d (length d) where
  point r z := (X d r+z,Y d r^2)
  test q a := ⟨A d q.1+a,V d q.2,1,V d q.2,zero_lt_one,zero_lt_one.trans_le (V_one ..)⟩
  read := Prod.fst
  X := X d
  A q := A d q.1
  Y := ovalY d
  abscissa := by intros;rfl
  test_iff := by
    intro q r a z
    have w := zero_lt_one.trans_le (V_one d q.2)
    simp only [Oval.test,ovalY,v,div_one]
    field_simp
    constructor <;> intro h <;> linarith only [h]
  xbits r := (X_bits d r).mono (by unfold length;omega)
  abits q := (A_bits _ _).mono (by unfold length;omega)
  ybits := oval_width d
  left := by
    intro r hr q hq g
    have u := (ellipse_signs hr hq).1 g
    unfold disc at u
    unfold ovalY
    linarith only [u,sq_nonneg (Y d r/B d q.2)]
  right := by
    intro r hr q hq g
    have u := (ellipse_signs hr hq).2 g
    unfold disc at u
    unfold ovalY
    linarith only [u]
  point_ok := by
    intro r b n a z h
    unfold length at h
    exact ⟨short_of_bits ((X_bits _ _).add z) (by omega),
      short_of_bits ((Y_bits d r).pow 2) (by omega)⟩
  test_ok := by
    intro q b n a z h
    unfold length at h
    have v := short_of_bits ((B_bits d q.2).pow 2) (b:=b) (by omega)
    exact ⟨short_of_bits ((A_bits _ _).add z) (by omega),v,short_of_bits Bits.one (by omega),v⟩

end
end EpsNets3D.Transversals.Precision
