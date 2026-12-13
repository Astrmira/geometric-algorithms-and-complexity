module

public import Mathlib.Analysis.InnerProductSpace.PiL2
public import Mathlib.Analysis.SpecialFunctions.Log.Basic
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals.Nav
noncomputable section
open scoped Classical
open Finset


variable {I J K D : Type} {R : I → J → Prop} {S T : Finset I}
  {w : I → ℝ} {y : J → ℝ} {i : I} {j : J} {B : ℝ} {n : ℕ}

/-- 第一指标是可选变量，第二指标是需要覆盖的目标。 -/
def Cover (R : I → J → Prop) (S : Finset I) :=
  ∀ j, ∃ i ∈ S, R i j

def Solvable (R : I → J → Prop) := ∀ j, ∃ i, R i j

def opt (R : I → J → Prop) := sInf {n : ℕ | ∃ S, Cover R S ∧ S.card = n}

def load (R : I → J → Prop) [Fintype I] (w : I → ℝ) (j : J) :=
  ∑ i ∈ univ.filter (fun i => R i j), w i

variable [Fintype I]

structure Feasible (R : I → J → Prop) (w : I → ℝ) : Prop where
  lo : ∀ i, 0 ≤ w i
  hi : ∀ i, w i ≤ 1
  hit : ∀ j, 1 ≤ load R w j

def lp (R : I → J → Prop) :=
  sInf {b : ℝ | ∃ w, Feasible R w ∧ (∑ i, w i) = b}

def gap (R : I → J → Prop) := (opt R:ℝ)/lp R

omit [Fintype I] in
theorem Cover.opt_le (a : Cover R S) : opt R ≤ S.card :=
  Nat.sInf_le (s := {n : ℕ | ∃ T, Cover R T ∧ T.card = n}) ⟨S,a,rfl⟩

omit [Fintype I] in
theorem Cover.mono (a : Cover R S) (h : S ⊆ T) : Cover R T := by
  intro j
  obtain ⟨i,g,e⟩ := a j
  exact ⟨i,h g,e⟩

omit [Fintype I] in
theorem Cover.solvable (a : Cover R S) : Solvable R := fun j => by
  obtain ⟨i,_,e⟩ := a j
  exact ⟨i,e⟩

theorem Solvable.all (h : Solvable R) : Cover R univ := fun j => by
  obtain ⟨i,g⟩ := h j
  exact ⟨i,mem_univ _,g⟩

theorem Solvable.attains (h : Solvable R) : ∃ S, Cover R S ∧ S.card = opt R :=
  Nat.sInf_mem (s := {n : ℕ | ∃ T, Cover R T ∧ T.card = n}) ⟨_,univ,h.all,rfl⟩

theorem Solvable.cap (h : Solvable R) : opt R ≤ Fintype.card I :=
  h.all.opt_le.trans_eq card_univ

theorem Solvable.pos [Nonempty J] (h : Solvable R) : 0 < opt R := by
  obtain ⟨j⟩ := ‹Nonempty J›
  obtain ⟨S,a,b⟩ := h.attains
  obtain ⟨i,v,_⟩ := a j
  exact (card_pos.mpr ⟨i,v⟩).trans_eq b

theorem load_mono {v : I → ℝ} (h : ∀ i, w i ≤ v i) : load R w j ≤ load R v j :=
  sum_le_sum fun i _ => h i

theorem load_le (h : ∀ i, 0 ≤ w i) : load R w j ≤ ∑ i, w i :=
  sum_le_sum_of_subset_of_nonneg (filter_subset ..) (fun _ _ _ => h _)

theorem load_one (R : I → J → Prop) (j : J) :
    load R (fun _ => 1) j = ((univ.filter fun i => R i j).card:ℝ) := by simp [load]

theorem Feasible.total [Nonempty J] (h : Feasible R w) : 1 ≤ ∑ i, w i := by
  obtain ⟨j⟩ := ‹Nonempty J›
  exact (h.hit j).trans (load_le h.lo)

def pick (S : Finset I) (i : I) : ℝ := if i ∈ S then 1 else 0

theorem pick_sum (S : Finset I) : ∑ i, pick S i = (S.card:ℝ) := by
  simp [pick]

theorem Cover.relax (a : Cover R S) : Feasible R (pick S) := by
  have p : ∀ i, 0 ≤ pick S i := fun i => by unfold pick;split <;> norm_num
  refine ⟨p,fun i => by unfold pick;split <;> norm_num,fun j => ?_⟩
  obtain ⟨i,v,g⟩ := a j
  have b : pick S i = 1 := by simp [pick,v]
  exact b.ge.trans (single_le_sum (fun k _ => p k) (mem_filter.mpr ⟨mem_univ _,g⟩))

theorem Feasible.lp_le (a : Feasible R w) : lp R ≤ ∑ i, w i := by
  apply csInf_le _ (show (∑ i, w i) ∈ {b : ℝ | ∃ v, Feasible R v ∧ (∑ i,v i) = b}
    from ⟨w,a,rfl⟩)
  exact ⟨0,by rintro _ ⟨v,h,rfl⟩;exact sum_nonneg fun i _ => h.lo i⟩

theorem Solvable.lp_opt (h : Solvable R) : lp R ≤ opt R := by
  obtain ⟨S,a,e⟩ := h.attains
  simpa [pick_sum,e] using a.relax.lp_le

theorem compact_feasible (R : I → J → Prop) : IsCompact {w | Feasible R w} := by
  have eq : {w | Feasible R w} = Set.Icc (fun _ : I => (0:ℝ)) (fun _ => 1) ∩
      ⋂ j, {w | 1 ≤ load R w j} := by
    ext w
    simp only [Set.mem_ofPred_eq,Set.mem_inter_iff,Set.mem_Icc,Set.mem_iInter]
    exact ⟨fun h => ⟨⟨h.lo,h.hi⟩,h.hit⟩,fun ⟨⟨a,b⟩,c⟩ => ⟨a,b,c⟩⟩
  rw [eq]
  exact isCompact_Icc.inter_right (isClosed_iInter fun j =>
    isClosed_le continuous_const (continuous_finsetSum _ fun i _ => continuous_apply i))

theorem Solvable.optimal (h : Solvable R) : ∃ w, Feasible R w ∧ (∑ i,w i) = lp R := by
  obtain ⟨w,g,b⟩ := (compact_feasible R).exists_isMinOn ⟨_,h.all.relax⟩
    (show Continuous (fun w : I → ℝ => ∑ i, w i) from
      continuous_finsetSum _ fun i _ => continuous_apply i).continuousOn
  refine ⟨w,g,le_antisymm ?_ (Feasible.lp_le g)⟩
  refine le_csInf ⟨_,w,g,rfl⟩ ?_
  rintro _ ⟨v,a,rfl⟩
  exact b a

theorem Solvable.one [Nonempty J] (h : Solvable R) : 1 ≤ lp R := by
  obtain ⟨w,g,b⟩ := h.optimal
  exact g.total.trans_eq b

end
end EpsNets3D.Transversals.Nav
