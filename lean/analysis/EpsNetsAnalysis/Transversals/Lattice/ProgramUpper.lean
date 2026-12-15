module

public import EpsNetsAnalysis.Transversals.Lattice.ProgramLower

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

open Physical Cell NetGraph Incidence
variable {V E I J : Type} [Fintype V] [Fintype E] [Fintype I]

namespace Cell

theorem hit_weight {r S : Finset J} (h : ∃ j ∈ r, j ∈ S) :
    1 ≤ ∑ i ∈ r, Cell.val S i := by
  obtain ⟨j,m,q⟩ := h
  have e : Cell.val S j = 1 := ite_eq_left q
  exact e.ge.trans (single_le_sum (f:=Cell.val S) (fun _ _ => val_nonneg _ _) m)

theorem union_weight [DecidableEq J] (r S T : Finset J) :
    (∑ j ∈ r, Cell.val (S ∪ T) j) ≤ (∑ j ∈ r, Cell.val S j) + ∑ j ∈ r, Cell.val T j := by
  rw [← sum_add_distrib]
  refine sum_le_sum fun j _ => ?_
  by_cases a : j ∈ S <;> by_cases b : j ∈ T <;> norm_num [Cell.val,a,b]

def halves (S T L R : Finset J) (j : J) :=
  (Cell.val S j + Cell.val T j + Cell.val L j + Cell.val R j) / 2

theorem halves_sum [Fintype J] (S T L R : Finset J) :
    ∑ j, halves S T L R j = ((S.card:ℝ)+T.card+L.card+R.card)/2 := by
  simp only [halves,← sum_div,sum_add_distrib,indicator]

theorem halves_pos (S T L R : Finset J) (j : J) : 0 ≤ halves S T L R j :=
  div_nonneg (add_nonneg (add_nonneg (add_nonneg (val_nonneg _ _) (val_nonneg _ _))
    (val_nonneg _ _)) (val_nonneg _ _)) (by norm_num)

theorem halves_hub [DecidableEq J] {X : Finset (Finset J)} {S T L R : Finset J}
    (h : Hit X S) (g : Hit X (T ∪ (L ∪ R))) : Covered X (halves S T L R) := by
  intro r m
  have a := hit_weight (h _ m)
  have b := hit_weight (g _ m)
  have c := union_weight r T (L ∪ R)
  have d := union_weight r L R
  simp only [halves, ← sum_div, sum_add_distrib]
  linarith

theorem halves_wire {X : Finset (Finset J)} {S T L R : Finset J}
    (h : Hit X L) (g : Hit X R) : Covered X (halves S T L R) := by
  intro r m
  have a := hit_weight (h _ m)
  have b := hit_weight (g _ m)
  have c := sum_nonneg (s:=r) (fun j _ => val_nonneg S j)
  have d := sum_nonneg (s:=r) (fun j _ => val_nonneg T j)
  simp only [halves, ← sum_div, sum_add_distrib]
  linarith

end Cell

namespace Layout

variable {D : Incidence V E} {P : I → ℤ × ℤ} (A : Layout D P)

theorem uniform_hubs (a : Bool) :
    ∃ S : Finset (I × I), S.card ≤ Fintype.card V * (23-a.toNat) ∧
      ∀ U : Finset (I × I), S ⊆ U → (∀ e d, a = true → A.side e d ∈ U) →
        ∀ v, Hit (Chart.coreH.mapped (A.lab v)).rows U := by
  let b : Signal E := fun _ _ => a
  have plans (v : V) : Chart.coreH.Plan (A.ports v b) (23-a.toNat) := by
    have t : D.active b v ↔ a = true := by
      constructor
      · intro h
        obtain ⟨e,g|g⟩ := D.covered v
        · exact h.1 e g
        · exact h.2 e g
      · exact fun m => ⟨fun _ _ => m,fun _ _ => m⟩
    have q := Chart.hub_upper (A.ports v b)
    simp only [A.uses,t] at q
    cases a <;> exact q
  obtain ⟨S,n,h⟩ := A.hubs b _ plans
  exact ⟨S,by simpa using n,h⟩

theorem oriented_wires (a : Bool) :
    ∃ T : Finset (I × I), T.card ≤ ∑ e, (A.k e + 1) ∧
      (∀ e, Hit (A.line e).rows T) ∧ ∀ e, A.side e a ∈ T := by
  let b : Signal E := fun _ d => decide (d = a)
  have plans (e : E) : (A.track e).via (b e false) (b e true) (A.k e + 1) := by
    have h := Track.realize_odd (A.odd e) (b e false) (b e true)
    cases a <;> simpa [b] using h
  obtain ⟨T,n,h,m⟩ := A.wires b _ plans
  exact ⟨T,n,h,fun e => m e a (by simp [b])⟩

/-- 顶点用全关、全开清单，导线用左开、右开清单。两份导线已含全部端口。 -/
theorem program_upper : ∃ c ∈ costs (distP P), c ≤ (cost (forced (distP P)) : ℝ) + A.offset := by
  obtain ⟨S,ns,hs⟩ := A.uniform_hubs false
  obtain ⟨T,nt,ht⟩ := A.uniform_hubs true
  obtain ⟨L,nl,hl,ml⟩ := A.oriented_wires false
  obtain ⟨R,nr,hr,mr⟩ := A.oriented_wires true
  have cov : Covered (allRows A.lab A.line) (halves S T L R) := by
    apply cover_allRows.mpr
    refine ⟨fun v => halves_hub (hs S (by exact fun _ m => m) (by simp) v)
      (ht (T ∪ (L ∪ R)) subset_union_left ?_ v),fun e => halves_wire (hl e) (hr e)⟩
    intro e d _
    apply mem_union_right
    cases d
    · exact mem_union_left _ (ml e)
    · exact mem_union_right _ (mr e)
  obtain ⟨c,hc,e⟩ := A.reduction.lift_cost (halves_pos _ _ _ _) cov
  refine ⟨c,hc,e.trans (add_le_add le_rfl ?_)⟩
  rw [halves_sum]
  have u : (S.card : ℝ) ≤ (Fintype.card V : ℝ) * 23 := by
    norm_num at ns
    exact_mod_cast ns
  have v : (T.card : ℝ) ≤ (Fintype.card V : ℝ) * 22 := by
    norm_num at nt
    exact_mod_cast nt
  have x : (L.card : ℝ) ≤ ∑ e, ((A.k e:ℝ)+1) := by exact_mod_cast nl
  have y : (R.card : ℝ) ≤ ∑ e, ((A.k e:ℝ)+1) := by exact_mod_cast nr
  unfold offset
  linarith

/-- 原始无向边覆盖线性规划的最小值。 -/
theorem exact_lp (cub : D.cubic) :
    IsLeast (costs (distP P)) ((cost (forced (distP P)) : ℝ) + (Fintype.card V : ℝ)*23 +
      (∑ e, ((A.k e : ℝ)+1)) - (Fintype.card V : ℝ)/2) := by
  obtain ⟨c,hc,b⟩ := A.program_upper
  have e := le_antisymm b (A.program_lower cub hc)
  have eq : (cost (forced (distP P)) : ℝ) + (Fintype.card V : ℝ)*23 +
      (∑ e, ((A.k e : ℝ)+1)) - (Fintype.card V : ℝ)/2 =
      (cost (forced (distP P)) : ℝ) + A.offset := by unfold offset; ring
  rw [eq]
  exact ⟨e ▸ hc,fun _ h => A.program_lower cub h⟩

end Layout

end
end EpsNets3D.Transversals.Lattice
