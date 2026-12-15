module

public import EpsNetsAnalysis.Transversals.Remaining.LayerScore

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Prob Nav Terminal FreeSites Filter Topology
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {b : Selector v}
  {m r j : ℕ} {T : Parts A 3} {p q : A} {S : Finset A}

variable {a : Score}

omit [DecidableEq A] in
theorem fourth_site (m : 4 ≤ Fintype.card A) (T : Parts A 3) :
    ∃ i : A, i ∉ T.val := by
  by_contra! n
  have t := size_part T
  rw [eq_univ_of_forall n,card_univ] at t
  omega

theorem normal_ratio (g : General v univ) (m : 4 ≤ Fintype.card A)
    (b : Selector v) (T : Parts A 3) (w : ℝ)
    (same : ∀ i ∈ T.val, a (v i) = w) (off : ∀ i ∉ T.val, a (v i) ≠ w) :
    ∃ t : ℝ, t ≠ 0 ∧ ∀ i, a (v i)-w = t*(rim b T (v i)-baseVal b T) := by
  obtain ⟨i,u⟩ := fourth_site m T
  let t := (a (v i)-w)/(rim b T (v i)-baseVal b T)
  have d := sub_ne_zero.mpr (off_base g b u)
  have k := div_ne_zero (sub_ne_zero.mpr (off i u)) d
  let z := a - t • rim b T
  let c := w - t*baseVal b T
  have f : insert i T.val ⊆ Flat v z c := by
    intro j l
    refine mem_filter.mpr ⟨mem_univ _,?_⟩
    simp only [z,c,LinearMap.sub_apply,LinearMap.smul_apply,smul_eq_mul]
    rcases mem_insert.mp l with rfl|s
    · have y : t*(rim b T (v j)-baseVal b T) = a (v j)-w := div_mul_cancel₀ _ d
      linarith
    rw [on_base b s,same _ s]
  have h : z = 0 := by
    by_contra e
    have q := (card_le_card f).trans (flat_size g e c)
    rw [card_insert_of_notMem u,size_part] at q
    omega
  obtain ⟨j,l⟩ := card_pos.mp (show 0 < T.val.card from by rw [size_part];decide)
  have a0 : a = t • rim b T := sub_eq_zero.mp h
  refine ⟨t,k,fun x => ?_⟩
  rw [← same j l,a0,LinearMap.smul_apply,LinearMap.smul_apply,smul_eq_mul,
    smul_eq_mul,on_base b l,mul_sub]

def topAt (v : A → Space 3) (p : A) (a : Score) :=
  univ.filter fun i => a (v p) < a (v i)

theorem layer_turn (g : General v univ) (m : 4 ≤ Fintype.card A)
    (b : Selector v) (T : Parts A 3) (p : A)
    (same : ∀ i ∈ T.val, a (v i) = a (v p)) (off : ∀ i ∉ T.val, a (v i) ≠ a (v p)) :
    topAt v p a = high b T ∨ topAt v p a = low b T := by
  obtain ⟨t,l,k⟩ := normal_ratio g m b T _ same off
  rcases lt_or_gt_of_ne l with z|z
  · right
    ext i
    simp only [topAt,low,mem_filter,mem_univ,true_and]
    rw [← sub_pos,k]
    rw [mul_pos_iff]
    simp [z,z.not_gt]
  left
  ext i
  simp only [topAt,high,mem_filter,mem_univ,true_and]
  rw [← sub_pos,k]
  exact (mul_pos_iff_of_pos_left z).trans sub_pos

end
end EpsNets3D.Transversals.Records
