module

public import EpsNetsAnalysis.Transversals.Proof17.NoDouble

@[expose] public section
namespace EpsNets3D.Transversals.Records.PairDepth
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}
  {r m : ℕ} {b : Selector v} {T : Parts A 3}

/-- 逐层浅点对上界。D 用有序计数除二给出无序点对数。 -/
theorem layer_pairs (g : General v univ) (b : Selector v) (w : 2*r+4 ≤ Fintype.card A) :
    D v r ≤ facets b id r + ((r:ℝ)+1)*((visible v r).card-(r:ℝ)-2) := by
  obtain ⟨a,o⟩ := ordered_exists g
  obtain ⟨u,h⟩ := minimize g
  have s := sum_le_sum (s:=univ) fun p _ => every_point g b h o w p
  rw [o.identity g b (by omega),sum_add_distrib,← mul_sum,flag_sum,
    show @filter A (Membership.mem (visible v r)) (fun _ => Classical.propDecidable _) univ = visible v r by ext;simp] at s
  linarith only [s,spent_once g b h w]

omit [DecidableEq A] in
theorem full_count (w : 2 ≤ Fintype.card A)
    (a : ∀ p q : A, p ≠ q → Exposed v p q r) :
    D v r = (Fintype.card A:ℝ)*((Fintype.card A:ℝ)-1)/2 := by
  classical
  have e (p : A) : ∑ q, flag (Exposed v p q r) = (Fintype.card A:ℝ)-1 := by
    rw [flag_sum,show univ.filter (Exposed v p · r) = univ.erase p by
      ext q
      simp only [mem_filter,mem_univ,true_and,mem_erase,and_true]
      exact ⟨fun h => h.1.symm,fun h => a _ _ h.symm⟩,card_erase_of_mem (mem_univ _),card_univ,
      Nat.cast_sub (by omega : 1 ≤ Fintype.card A),Nat.cast_one]
  rw [D]
  simp_rw [e]
  rw [sum_const,card_univ,nsmul_eq_mul]

theorem all_cost (g : General v univ) (b : Selector v) (w : 2*r+4 ≤ Fintype.card A)
    (a : ∀ p q : A, p ≠ q → Exposed v p q r) :
    (Fintype.card A:ℝ)*((Fintype.card A:ℝ)-1)/2 ≤ facets b id r + (cap (Fintype.card A) r:ℝ)/2 := by
  rw [← full_count (by omega) a,cap_real _ _ (by omega)]
  have u : ((visible v r).card:ℝ) ≤ Fintype.card A := Nat.cast_le.mpr (card_le_univ _)
  linarith only [layer_pairs g b w,mul_le_mul_of_nonneg_left u (show 0 ≤ (r:ℝ)+1 by positivity)]

end
end EpsNets3D.Transversals.Records.PairDepth
