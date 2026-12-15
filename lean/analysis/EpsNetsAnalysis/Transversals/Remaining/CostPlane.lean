module

public import EpsNetsAnalysis.Transversals.Remaining.RowOracle

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

open Diagram

variable {I : Type} {D : I → I → ℝ} {u v : I} {E : Finset I}

-- 每个站点在自身目标处严格取胜；其余比较允许任意并列。
structure Model (D : I → I → ℝ) where
  chart : Frame I
  x : I → ℝ
  y : I → ℝ
  loyal : Loyal D
  cmp : ∀ i j t, chart.score i (x t) (y t) < chart.score j (x t) (y t) ↔ D j t < D i t

def farEnd (v : I) (E : Finset I) :=
  if h : ∃ u, u ≠ v ∧ E = {v,u} then Classical.choose h else v

theorem far_spec (h : E.card = 2) (m : v ∈ E) :
    farEnd v E ≠ v ∧ E = {v,farEnd v E} := by
  have s : Simple {E} := by
    intro e a
    rw [mem_singleton.mp a];exact h
  have p := s.other (mem_singleton_self E) m
  rw [farEnd,dite_eq_left p]
  exact Classical.choose_spec p

theorem far_pair (n : u ≠ v) : farEnd v {v,u} = u := by
  obtain ⟨k,b⟩ := far_spec (E:={v,u}) (by simp [n.symm]) (mem_insert_self _ _)
  have t : farEnd v {v,u} ∈ ({v,u} : Finset I) :=
    b.ge (mem_insert_of_mem (mem_singleton_self _))
  exact mem_singleton.mp ((mem_insert.mp t).resolve_left k)

theorem Model.top (f : Model D) (v : I) : f.chart.Solo v (f.x v) (f.y v) :=
  fun _ n => (f.cmp _ _ _).mpr (f.loyal _ _ n.symm)

def Model.data (f : Model D) (v : I) : HalfPrice.Data (Finset I) I where
  a E := f.chart.gx v (f.x v) (f.y v) (farEnd v E)
  b E := f.chart.gy v (f.x v) (f.y v) (farEnd v E)
  x j := f.x j - f.x v
  y j := f.y j - f.y v

theorem Model.hit (f : Model D) (n : u ≠ v) (t : I) :
    1 < (f.data v).score {v,u} t ↔ D u t < D v t := by
  conv_rhs =>
    rw [← f.cmp,← sub_pos,Frame.score_diff (f.top v) n,
      mul_pos_iff_of_pos_left (Frame.loss_pos (f.top v) n)]
  simp [HalfPrice.Data.score,data,Frame.excess,sub_pos,far_pair n]

variable [Fintype I]

theorem Model.thin (f : Model D) :
    NetGraph.good D (NetGraph.diagramGraph f.chart) ∧
    NetGraph.cost (NetGraph.diagramGraph f.chart) ≤ 3*Fintype.card I := by
  have g : f.chart.visible := fun v => ⟨_,_,f.top v⟩
  constructor
  · intro i
    refine ⟨(NetGraph.diagramGraph f.chart).free i,fun j n => ?_⟩
    obtain ⟨k,e,t⟩ := Frame.improve g (f.top i) (f.top j i n.symm)
    exact ⟨k,mem_filter.mpr ⟨mem_univ _,Frame.checked.mpr e⟩,(f.cmp _ _ _).mp t⟩
  have b := NetGraph.diagram_bound f.chart
  rw [← NetGraph.twice] at b
  omega

end
end EpsNets3D.Transversals.Choice
