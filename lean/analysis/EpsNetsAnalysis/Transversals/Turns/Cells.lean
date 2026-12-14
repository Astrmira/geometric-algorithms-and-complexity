module

public import EpsNetsAnalysis.Transversals.Turns.Axis
public import EpsNetsAnalysis.Transversals.Occurrences.Largest

@[expose] public section

namespace EpsNets3D.Transversals.Turns
noncomputable section
open scoped Classical
open Finset

open Polynomial Real
variable {P Q : ℝ[X]} {x y z a d : ℝ} {b n : ℕ}
  {I J : Type} {U A S : Finset I} {V Y : I → ℝ}


def tiles (b : ℕ) := ((b:ℝ)+1)*(b+1)
def pair (P Q : ℝ[X]) (V Y : I → ℝ) (x : I) := (tick P (V x),tick Q (Y x))

theorem tiles_one (b : ℕ) : 1 ≤ tiles b :=
  one_le_mul_of_one_le_of_one_le (by linarith [Nat.cast_nonneg (α:=ℝ) b])
    (by linarith [Nat.cast_nonneg (α:=ℝ) b])

theorem tiles_count (p : P.natDegree ≤ b) (q : Q.natDegree ≤ b)
    (A : Finset I) (V Y : I → ℝ) : ((A.image (pair P Q V Y)).card:ℝ) ≤ tiles b := by
  have t : A.image (pair P Q V Y) ⊆ range (b+1) ×ˢ range (b+1) := by
    intro _ h
    obtain ⟨i,_,rfl⟩ := mem_image.mp h
    exact mem_product.mpr ⟨mem_range.mpr (Nat.lt_succ_of_le (index p _)),
      mem_range.mpr (Nat.lt_succ_of_le (index q _))⟩
  simpa only [card_product,card_range,Nat.cast_mul,Nat.cast_add,Nat.cast_one,tiles]
    using (Nat.cast_le.mpr (card_le_card t) :
      ((A.image (pair P Q V Y)).card:ℝ) ≤ (range (b+1) ×ˢ range (b+1)).card)

theorem select (p : P.natDegree ≤ b) (q : Q.natDegree ≤ b) (V Y : I → ℝ)
    (e : 0 < x) (m : x ≤ A.card) :
    ∃ U ⊆ A,x/tiles b ≤ U.card ∧ U.Nonempty ∧
      (∀ i ∈ U,∀ j ∈ U,tick P (V i)=tick P (V j)) ∧
      (∀ i ∈ U,∀ j ∈ U,tick Q (Y i)=tick Q (Y j)) := by
  have l := zero_lt_one.trans_le (tiles_one b)
  obtain ⟨i,_,w⟩ := Occurrences.largest one_pos e l (tiles_count p q A V Y) (by simpa using m)
  rw [one_mul] at w
  let f := pair P Q V Y
  have h (s) (r : s ∈ Cross.part A f i) (t) (u : t ∈ Cross.part A f i) : f s=f t :=
    (Cross.mem.mp r).2.trans (Cross.mem.mp u).2.symm
  exact ⟨Cross.part A f i,fun _ q => (Cross.mem.mp q).1,w,
    card_pos.mp (Nat.cast_pos.mp ((div_pos e l).trans_le w)),
    fun _ a _ b => congrArg Prod.fst (h _ a _ b),fun _ a _ b => congrArg Prod.snd (h _ a _ b)⟩

end
end EpsNets3D.Transversals.Turns
