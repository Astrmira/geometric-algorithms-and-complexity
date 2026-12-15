module

public import EpsNetsAnalysis.Transversals.Result16.Estimates

@[expose] public section

namespace EpsNets3D.Transversals.Budget16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Navigation16
variable {I J V : Type} {n k h d : ℕ} {x w : ℝ}

variable [Fintype I] [Fintype J] {R : I → I → Prop} {S : J → J → Prop}

theorem mapped (e : I ≃ J) (a : ∀ i j, R i j ↔ S (e i) (e j)) (p : Solvable R) :
    opt S ≤ opt R ∧ lp S ≤ lp R := by
  constructor
  · obtain ⟨T,c,l⟩ := p.attains
    have q : Cover S (T.image e) := by
      intro j
      obtain ⟨i,rfl⟩ := e.surjective j
      obtain ⟨u,h,g⟩ := c i
      exact ⟨e u,mem_image_of_mem e h,(a u i).mp g⟩
    exact q.opt_le.trans_eq ((card_image_of_injective T e.injective).trans l)
  obtain ⟨f,h,r⟩ := p.optimal
  let g := f ∘ e.symm
  have b : Feasible S g := by
    refine ⟨fun i => h.lo _,fun i => h.hi _,?_⟩
    intro j
    obtain ⟨i,rfl⟩ := e.surjective j
    apply (h.hit i).trans_eq
    simp only [load,sum_filter]
    rw [←Equiv.sum_comp e (fun j => if S j (e i) then g j else 0)]
    exact sum_congr rfl fun j _ => by simp [a,g]
  exact b.lp_le.trans_eq ((Equiv.sum_comp e.symm f).trans r)

theorem identical (e : I ≃ J) (a : ∀ i j, R i j ↔ S (e i) (e j))
    (p : Solvable R) (q : Solvable S) : opt S = opt R ∧ lp S = lp R := by
  obtain ⟨b,c⟩ := mapped e a p
  obtain ⟨f,g⟩ := mapped (R:=S) (S:=R) e.symm
    (fun i j => by simpa using (a (e.symm i) (e.symm j)).symm) q
  exact ⟨le_antisymm b f,le_antisymm c g⟩

def successor (n : ℕ) : Fin n → Dest (0 : Fin (n+1)) :=
  fun i => ⟨i.succ,(Fin.succ_ne_zero i).symm⟩

theorem bijective (n : ℕ) : Function.Bijective (successor n) := by
  constructor
  · exact fun _ _ h => Fin.succ_injective _ (congrArg (fun i => i.val) h)
  rintro ⟨i,q⟩
  cases i using Fin.cases with
  | zero => exact (q rfl).elim
  | succ j => exact ⟨j,rfl⟩

/-- 平移后的非源站点再加回零点，同一个实例的两项最优值都保持不变。 -/
theorem insert_source {X : I → Space d} (u : Function.Injective X) (v : Valid X) :
    ∃ P : Fin (Fintype.card I+1) → Space d,Function.Injective P ∧ P 0 = 0 ∧
      (∀ i : Fin (Fintype.card I), ∃ j, P i.succ = X j) ∧
      opt (fromSite P 0) = opt (Eucl X) ∧ lp (fromSite P 0) = lp (Eucl X) := by
  let e := Fintype.equivFin I
  let P : Fin (Fintype.card I+1) → Space d := Fin.cases 0 (X ∘ e.symm)
  have h : Function.Injective P := by
    intro i j
    cases i using Fin.cases <;> cases j using Fin.cases
    · exact fun _ => rfl
    · intro h
      exact ((v _ ) h.symm).elim
    · intro h
      exact ((v _) h).elim
    exact fun h => congrArg _ (e.symm.injective (u h))
  let f := e.trans (Equiv.ofBijective _ (bijective (Fintype.card I)))
  refine ⟨P,h,rfl,fun i => ⟨e.symm i,rfl⟩,identical f ?_ v.solvable (shifted h 0).solvable⟩
  have a (i : I) : move P 0 (f i)=X i := by
    change X (e.symm (e i))-0 = X i
    simp
  intro i j
  rw [fromSite,Eucl,Eucl,a,a]

end
end EpsNets3D.Transversals.Budget16
