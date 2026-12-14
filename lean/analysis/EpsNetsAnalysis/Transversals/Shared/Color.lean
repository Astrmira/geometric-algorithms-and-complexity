module

public import EpsNetsAnalysis.Transversals.Shared.Extend

@[expose] public section

namespace EpsNets3D.Transversals.Shared
noncomputable section
open scoped Classical
open Finset

open Prob Nav Shallow Real

variable {I V J Ω : Type} [DecidableEq I] [Fintype I] [Fintype V] [Fintype J] [DecidableEq Ω] [Fintype Ω]
  {d m : ℕ} {t K F p : ℝ} {R : I → J → Prop} {w : I → ℝ} {row : J → V} {A : V → Finset I}


def Shares (A : V → Finset I) (w : I → ℝ) (K : ℝ) (u : Finset I) :=
  ∃ (Ω : Type) (_ : Fintype Ω) (P : Law Ω) (f : Ω → Finset I),
    (∀ x, Compatible A (f x)) ∧
    (∀ i, 4*K * P.avg (hit f i) = if i ∈ u then w i else 0)

omit [Fintype I] [Fintype V] in
theorem empty (A : V → Finset I) (w : I → ℝ) (K : ℝ) : Shares A w K ∅ :=
  ⟨Unit,inferInstance,Law.pureAt (),fun _ => ∅,by simp [Compatible],by simp [hit]⟩

omit [Fintype I] in
theorem Double.share (h : Double A) (l : 1 ≤ K) (a : ∀ v, star A w v ≤ K)
    (r : ∀ i, 0 ≤ w i) (b : ∀ i, w i ≤ 1) (u : Finset I) : Shares A w K u := by
  induction u using Finset.induction_on with
  | empty => exact empty _ _ _
  | @insert i u hi ih =>
    obtain ⟨Ω,F,P,f,hf,c⟩ := ih
    let S := conflicts A i
    have g : 4*K*(∑ j ∈ S, P.avg (hit f j)) ≤ 3*K := by
      rw [mul_sum]
      apply le_trans _ (h.bound l a r b i)
      apply sum_le_sum
      intro j _
      rw [c]
      split
      · exact le_rfl
      exact r j
    have v := available f P S
    have z := mul_le_mul_of_nonneg_left v (show 0 ≤ 4*K by linarith)
    let B := 4*K*P.pr (free f S)
    have o : 1 ≤ B := by unfold B;linarith only [g,l,z]
    have m : 0 < B := zero_lt_one.trans_le o
    let p := w i/B
    have k : 0 ≤ p ∧ p ≤ 1 := ⟨div_nonneg (r i) m.le,
      (div_le_iff₀ m).mpr (by rw [one_mul];exact (b i).trans o)⟩
    refine ⟨Ω × Bool,inferInstance,P.both (bern p k),extend f S i,allowed f hf i,?_⟩
    intro j
    by_cases e : j=i
    · subst j
      rw [extra P f S (mem_insert_self ..),mul_add,c,ite_eq_right hi,zero_add,
        ite_eq_left (mem_insert_self ..),mul_left_comm]
      exact div_mul_cancel₀ _ m.ne'
    rw [keep P f S e,c]
    simp [e]

structure MatchingLaw (A : V → Finset I) (w : I → ℝ) (t : ℝ) (P : Law Ω)
    (f : Ω → Finset I) : Prop where
  matchings : ∀ x, Compatible A (f x)
  marginal : ∀ i, t * P.avg (hit f i) = w i

/-- 精确的边际可由有限概率空间上的一族匹配同时实现。 -/
theorem coloring (h : Double A) (l : 1 ≤ K) (a : ∀ v, star A w v ≤ K)
    (r : ∀ i, 0 ≤ w i) (b : ∀ i, w i ≤ 1) :
    ∃ (Ω : Type) (_ : Fintype Ω) (P : Law Ω) (f : Ω → Finset I), MatchingLaw A w (4*K) P f := by
  obtain ⟨Ω,F,P,f,hf,c⟩ := h.share l a r b univ
  exact ⟨Ω,F,P,f,hf,fun i => by simpa using c i⟩

omit [DecidableEq Ω] [Fintype V] in
theorem MatchingLaw.paid {P : Law Ω} {f : Ω → Finset I}
    (h : MatchingLaw A w t P f) : t*P.avg (fun x => ((f x).card:ℝ)) = ∑ i,w i := by
  have e (x) : ((f x).card:ℝ) = ∑ i, hit f i x := by simp [hit]
  simp_rw [e]
  rw [Law.avg_sum _ univ (hit f),mul_sum]
  exact sum_congr rfl fun i _ => h.marginal i

end
end EpsNets3D.Transversals.Shared
