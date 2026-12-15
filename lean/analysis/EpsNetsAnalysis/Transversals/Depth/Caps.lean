module

public import EpsNetsAnalysis.Transversals.Depth.Six
public import EpsNetsAnalysis.Transversals.FiniteLaw.Events

@[expose] public section

namespace EpsNets3D.Transversals.Depth
noncomputable section
open scoped Classical
open Finset Nav FreeSites Prob

variable {I A : Type} [Fintype I] {v : I → Space 3} {P : Law I} {β : ℝ}


def Deep (v : I → Space 3) (P : Law I) (β : ℝ) (i j : I) :=
  ∀ a : Form 3, eval a (v i) ≤ 0 → eval a (v j) ≤ 0 →
    β ≤ P.pr (fun k => eval a (v k) ≤ 0)

structure Caps (v : I → Space 3) (P : Law I) (β : ℝ) where
  form : I → I → Form 3
  symm : ∀ i j, form i j = form j i
  hit : ∀ i j, 0 < eval (form i j) (v i)
  strict : ∀ i j k, eval (form i j) (v k) ≠ 0
  cost : ∀ i j, P.pr (fun k => 0 < eval (form i j) (v k)) ≤ β

theorem shift (v : I → Space 3) (f : Form 3) :
    ∃ a : Form 3, ∀ k, (0 < eval a (v k) ↔ eval f (v k) ≤ 0) ∧ eval a (v k) ≠ 0 := by
  let B := univ.filter (fun k => 0 < eval f (v k))
  obtain ⟨t,h,g⟩ : ∃ t : ℝ, 0 < t ∧ ∀ k, 0 < eval f (v k) → t < eval f (v k) := by
    by_cases l : B.Nonempty
    · obtain ⟨i,j,k⟩ := exists_min_image B (fun i => eval f (v i)) l
      have z := (mem_filter.mp j).2
      exact ⟨eval f (v i)/2,by linarith,fun x b => by
        linarith [k x (mem_filter.mpr ⟨mem_univ _,b⟩)]⟩
    exact ⟨1,zero_lt_one,fun i c => False.elim (l ⟨i,mem_filter.mpr ⟨mem_univ _,c⟩⟩)⟩
  refine ⟨(-f.1,t-f.2),fun i => ?_⟩
  have r : eval (-f.1,t-f.2) (v i) = t - eval f (v i) := by
    simp only [FreeSites.eval,inner_neg_left]
    ring
  rw [r]
  rcases lt_or_ge 0 (eval f (v i)) with w|w
  · have e := g i w
    exact ⟨by constructor <;> intro <;> linarith,by linarith⟩
  exact ⟨iff_of_true (by linarith) w,by linarith⟩

theorem light [Nontrivial I] (h : ¬∃ i j, i ≠ j ∧ Deep v P β i j) :
    ∃ γ : ℝ, γ < β ∧ Nonempty (Caps v P γ) := by
  have z (i j : I) : ∃ a : Form 3, 0 < eval a (v i) ∧ 0 < eval a (v j) ∧
      (∀ k, eval a (v k) ≠ 0) ∧ P.pr (fun k => 0 < eval a (v k)) < β := by
    obtain ⟨m,d,g⟩ : ∃ m, i ≠ m ∧ (i = j ∨ j = m) := by
      by_cases e : i = j
      · obtain ⟨m,k⟩ := exists_ne i
        exact ⟨m,k.symm,.inl e⟩
      exact ⟨j,e,.inr rfl⟩
    have c : ¬Deep v P β i m := fun p => h ⟨i,m,d,p⟩
    unfold Deep at c
    push Not at c
    obtain ⟨f,r,t,u⟩ := c
    obtain ⟨a,s⟩ := shift v f
    refine ⟨a,(s i).1.mpr r,(s j).1.mpr (g.elim (fun e => e ▸ r) (fun e => e.symm ▸ t)),fun i => (s i).2,?_⟩
    exact lt_of_le_of_lt (P.pr_mono (fun k => (s k).1.mp)) u
  choose f e using z
  let x := Fintype.equivFin I
  let a := fun i j => if x i ≤ x j then f i j else f j i
  have b (i j) : a i j = a j i := by
    rcases lt_trichotomy (x i) (x j) with t|t|t
    · simp [a,t.le,t.not_ge]
    · rw [x.injective t]
    simp [a,t.le,t.not_ge]
  let cost := fun q : I × I => P.pr (fun k => 0 < eval (f q.1 q.2) (v k))
  obtain ⟨q,_,l⟩ := exists_max_image univ cost univ_nonempty
  refine ⟨cost q,(e q.1 q.2).2.2.2,⟨⟨a,b,?_,?_,?_⟩⟩⟩
  · intro i j
    unfold a
    split
    · exact (e i j).1
    exact (e j i).2.1
  · intro i j k
    unfold a
    split
    · exact (e i j).2.2.1 k
    exact (e j i).2.2.1 k
  intro i j
  unfold a
  split
  · exact l (i,j) (mem_univ _)
  exact l (j,i) (mem_univ _)

end
end EpsNets3D.Transversals.Depth
