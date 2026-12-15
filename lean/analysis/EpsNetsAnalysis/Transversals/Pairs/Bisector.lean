module

public import EpsNetsAnalysis.Transversals.Pairs.Power

@[expose] public section

namespace EpsNets3D.Transversals.Pairs
noncomputable section
open scoped Classical
open Finset

variable {P A F : Finset E} {a b x y z c d u v : E} {r t : ℝ}

theorem cross (h : 0 ≤ gap a b u) (k : gap a b v ≤ 0) :
    ∃ c, gap a b c = 0 ∧ (∀ x y, gap x y u = 0 → gap x y v = 0 → gap x y c = 0) ∧
      ∀ x y, 0 < gap x y u → 0 < gap x y v → 0 < gap x y c := by
  rcases h.eq_or_lt with e|h
  · exact ⟨u,e.symm,fun _ _ w _ => w,fun _ _ w _ => w⟩
  let t := gap a b u / (gap a b u - gap a b v)
  have d : 0 < gap a b u - gap a b v := by linarith
  have r : 0 < t := div_pos h d
  have s : t ≤ 1 := (div_le_one d).mpr (by linarith)
  refine ⟨along u v t,?_,?_,fun x y p q => ?_⟩
  · rw [gap_along]
    have b : t * (gap a b u - gap a b v) = gap a b u := div_mul_cancel₀ _ d.ne'
    linarith
  · intro x y j l
    simp [gap_along,j,l]
  rw [gap_along]
  exact add_pos_of_nonneg_of_pos (mul_nonneg (by linarith) p.le) (mul_pos r q)

theorem tied_one (F : Finset E) (le : 0 ≤ gap a b c)
    (e : ∀ z ∈ F, z ≠ b) (h : ∀ z ∈ F, 0 < gap b z c) :
    ∃ d, gap a b d = 0 ∧ ∀ z ∈ F, 0 < gap b z d := by
  obtain ⟨d,l,_,v⟩ := cross (v:=b) le (by simp [gap])
  refine ⟨d,l,fun z i => v b z (h z i) (pos_iff.mpr ?_)⟩
  rw [dist_self]
  exact dist_pos.mpr (e z i).symm

/-- 删掉一个补点以后，取等距球心，保留其余全部严格间隙。 -/
theorem tied (F : Finset E) (h : ∀ z ∈ F, z ≠ a ∧ z ≠ b)
    (g : ∀ z ∈ F, 0 < gap a z c ∧ 0 < gap b z c) :
    ∃ d, gap a b d = 0 ∧ ∀ z ∈ F, 0 < gap a z d := by
  rcases le_total 0 (gap a b c) with l|l
  · obtain ⟨d,w,q⟩ := tied_one F l (fun z i => (h z i).2) (fun z i => (g z i).2)
    refine ⟨d,w,fun z i => ?_⟩
    rw [trans a b z,w,zero_add]
    exact q z i
  obtain ⟨d,w,q⟩ := tied_one (a:=b) (b:=a) (c:=c) F (by rw [flip]; linarith)
      (fun z i => (h z i).1) (fun z i => (g z i).1)
  exact ⟨d,by rw [flip,w,neg_zero],q⟩

def Outside (P : Finset E) (a b : E) := P \ {a,b}

theorem outside : z ∈ Outside P a b ↔ z ∈ P ∧ z ≠ a ∧ z ≠ b := by
  simp [Outside]

def Completions (P : Finset E) (a b : E) :=
  (Outside P a b).filter (fun z => Exact P {a,b,z})

theorem completion_iff :
    x ∈ Completions P a b ↔ x ∈ Outside P a b ∧ Exact P {a,b,x} := mem_filter

theorem witness (h : x ∈ Completions P a b) :
    ∃ c, gap a b c = 0 ∧ ∀ z ∈ Outside P a b, z ≠ x → 0 < gap a z c := by
  obtain ⟨u,r⟩ := (completion_iff.mp h).2.separate
  have s (z) (i : z ∈ (Outside P a b).erase x) : z ∈ P ∧ z ≠ a ∧ z ≠ b :=
    outside.mp (mem_erase.mp i).2
  obtain ⟨d,t,g⟩ := tied (a:=a) (b:=b) (c:=u) ((Outside P a b).erase x)
    (fun z i => (s z i).2) (fun z i => by
      have v : z ∉ ({a,b,x} : Finset E) := by
        simp [(s z i).2.1,(s z i).2.2,(mem_erase.mp i).1]
      exact ⟨r a (by simp) z (s z i).1 v,r b (by simp) z (s z i).1 v⟩)
  exact ⟨d,t,fun z i e => g z (mem_erase.mpr ⟨e,i⟩)⟩

theorem of_tie (i : a ∈ P) (j : b ∈ P) (e : gap a b c = 0)
    (h : ∀ z ∈ Outside P a b, 0 < gap a z c) : Exact P {a,b} := by
  refine of_separate (P:=P) (A:={a,b}) (c:=c) (by simp [Finset.subset_iff]; grind) ⟨a,by simp⟩ ?_
  intro x k y l q
  have m := h y (mem_sdiff.mpr ⟨l,q⟩)
  simp at k
  rcases k with rfl|rfl
  · exact m
  linarith [trans a x y c]

theorem missed (i : a ∈ P) (j : b ∈ P) (q : ¬Exact P {a,b}) (e : gap a b c = 0)
    (h : ∀ z ∈ Outside P a b, z ≠ x → 0 < gap a z c) : gap a x c ≤ 0 := by
  by_contra! k
  apply q (of_tie i j e ?_)
  intro z r
  by_cases l : z = x
  · exact l.symm ▸ k
  exact h z r l

end
end EpsNets3D.Transversals.Pairs
