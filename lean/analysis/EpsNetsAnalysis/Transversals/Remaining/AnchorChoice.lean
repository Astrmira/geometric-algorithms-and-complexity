module

public import EpsNetsAnalysis.Transversals.Remaining.AnchorNormal
public import EpsNetsAnalysis.Transversals.Remaining.AnchorCoin

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset Prob Nav Terminal FreeSites Filter Topology
open scoped Classical
noncomputable section

open scoped RealInnerProductSpace
variable {I A B : Type} {D : Trial I} {S T : Finset I} {u : E}

variable {J : Type} [Fintype I] {p : Law I} {q : ℝ} {R : I → J → Prop}
  {w : I → E} {t : ℕ}

def Trial.goal (D : Trial I) (p : Law I) (q : ℝ) (u : E) :=
  D.base u ∧ q ≤ p.pr (D.above u)

def Trial.best (D : Trial I) (p : Law I) (q : ℝ) : E :=
  if h : ∃ u, D.goal p q u then Classical.choose h else 0

def setupTrial (w : I → E) (p : Law I) (q : ℝ)
    (z : 0 < t) (x : Fin t → I) (y : I) : Trial I :=
  let D : Trial I := ⟨w,support x,⟨_,seen.mpr ⟨⟨0,z⟩,rfl⟩⟩,y,0⟩
  { D with ref := D.best p q }

theorem load_eq (R : I → J → Prop) (p : Law I) (j : J) :
    load R p.mass j = p.pr (fun i => R i j) := by
  simp [load,Law.pr,Law.avg,sum_filter]

theorem ref_good (e : SeenBy R w) (l : Rich R p q)
    (z : 0 < t) (x : Fin t → I) {y : I} (h : y ∈ useful R (support x)) :
    let D := setupTrial w p q z x y
    D.binds ∅ ∧ q ≤ D.fraction p ∅ := by
  let D := setupTrial w p q z x y
  obtain ⟨j,m,b⟩ := (mem_filter.mp h).2
  obtain ⟨a,s,g⟩ := e j
  have lo (k) (r : k ∈ D.neg) : a (w k) ≤ s := not_lt.mp (mt (g k).mpr (m k r))
  obtain ⟨v,c,f⟩ := D.normed a (fun k r => (lo k r).trans_lt ((g y).mp b))
  have hv : D.goal p q v := by
    refine ⟨c,(l j).trans ?_⟩
    rw [load_eq]
    exact p.avg_le fun i => flag_mono fun u => f _ (fun k r => (lo k r).trans_lt ((g i).mp u))
  have hv' : D.goal p q D.ref := by
    change D.goal p q (D.best p q)
    have d : ∃ v, D.goal p q v := ⟨v,hv⟩
    rw [Trial.best,dite_eq_left d]
    exact d.choose_spec
  have r := Trial.reference hv'.1
  change D.binds ∅ ∧ q ≤ D.fraction p ∅
  exact ⟨⟨r.1,by simp⟩,by rw [Trial.fraction,r.2];exact hv'.2⟩

end
end EpsNets3D.Transversals.Records
