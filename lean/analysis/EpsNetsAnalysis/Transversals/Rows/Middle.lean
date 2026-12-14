module

public import EpsNetsAnalysis.Transversals.Rows.Transfer
public import EpsNetsAnalysis.Transversals.Rows.Fee

@[expose] public section

namespace EpsNets3D.Transversals.Rows
noncomputable section
open scoped Classical
open Finset

open Real
variable {I X T : Type} [LinearOrder T] {S U V W : Finset I} {F G : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {s t a b c : ℝ} {m n r k p : ℕ}


def middle (S : Finset I) (w : I → ℝ) (k : ℕ) (s : ℝ) :=
  S.filter fun i => w i < s ∧ s ≤ 2^k*w i

def rich (S : Finset I) (w : I → ℝ) (s : ℝ) := S.filter fun i => s ≤ w i

theorem fees (S : Finset I) (p : ℕ) (w : I → ℝ) (s : ℝ) :
    (∑ i ∈ S,fee p (w i) s) =
      (rich S w s).card + 4*(∑ i ∈ middle S w p s,w i)/s := by
  unfold fee
  rw [sum_add_distrib,←sum_filter,←sum_filter,sum_const,nsmul_eq_mul,mul_one,
    div_eq_mul_inv]
  simp only [div_eq_mul_inv,←sum_mul,←mul_sum]
  rfl

theorem middle_depth (z : 0 < s) {x : X} (u : s ≤ depth S F w x)
    (d : (S.filter fun i => F i x).card ≤ 3*2^p)
    (h : ¬∃ i ∈ rich S w s,F i x) :
    s/2 ≤ depth (middle S w (p+3) s) F w x := by
  let Q := S.filter fun i => F i x
  let M := (middle S w (p+3) s).filter fun i => F i x
  have m : M ⊆ Q := by
    intro i v
    obtain ⟨j,k⟩ := mem_filter.mp v
    exact mem_filter.mpr ⟨(mem_filter.mp j).1,k⟩
  have w' (i) (v : i ∈ Q \ M) : w i ≤ s/2^(p+3) := by
    obtain ⟨v,t⟩ := mem_sdiff.mp v
    obtain ⟨i0,e⟩ := mem_filter.mp v
    have r : w i < s := lt_of_not_ge fun a => h ⟨i,mem_filter.mpr ⟨i0,a⟩,e⟩
    rw [le_div_iff₀ (by positivity),mul_comm]
    exact le_of_not_ge fun a => t (mem_filter.mpr ⟨mem_filter.mpr ⟨i0,r,a⟩,e⟩)
  have r : ((Q \ M).card:ℝ) ≤ 3*2^p := by
    exact_mod_cast (card_le_card sdiff_subset).trans d
  have g : ∑ i ∈ Q \ M,w i ≤ s/2 := by
    apply (sum_le_sum w').trans
    rw [sum_const,nsmul_eq_mul]
    apply (mul_le_mul_of_nonneg_right r (by positivity : 0 ≤ s/2^(p+3))).trans
    rw [pow_add]
    field_simp
    linarith
  have a := sum_sdiff m (f:=w)
  rw [depth_filter] at u ⊢
  change s ≤ ∑ i ∈ Q,w i at u
  change s/2 ≤ ∑ i ∈ M,w i
  linarith


end
end EpsNets3D.Transversals.Rows
