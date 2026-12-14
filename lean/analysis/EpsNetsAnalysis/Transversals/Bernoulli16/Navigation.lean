module

public import EpsNetsAnalysis.Transversals.Bernoulli16.Values
public import EpsNetsAnalysis.Transversals.Result16.Joint

@[expose] public section

namespace EpsNets3D.Transversals.Bernoulli16
noncomputable section
open scoped Classical
open Finset

open Nav Rank
variable {I J : Type} {d m t k : ℕ} {R : I → J → Prop}
    {i : I} {S T U V : Finset I} {f g : Act I} {x y : ℝ}

open Shared Fusion16 Navigation16
variable {N : ℕ}

/-- 单源与两种全图用同一组互异站点，且各自使用实际的选项与需求类型。 -/
theorem navigation {P : Fin N → Space d} (q : 2 ≤ N) (h : Function.Injective P)
    (a : 1 ≤ k) (b : 1 ≤ t) :
    (∀ v, allThree (fromSite P v) k t) ∧ (∀ u, allThree (graph P u) k t) := by
  let _ : Nontrivial (Fin N) := Fintype.one_lt_card_iff_nontrivial.mp
    (by rw [Fintype.card_fin];exact q)
  constructor
  · intro v
    let _ := dest_nonempty v
    exact gaps (shifted h v).solvable a b
  let _ := demand_nonempty (Fin N)
  exact fun u => gaps (solvable_graph h u) a b

variable [Fintype I]

def controls (R : I → J → Prop) (k t : ℕ) (x y : ℝ) :=
  (x/k ≤ (opt R:ℝ)/saValue R k ∧ (opt R:ℝ)/saValue R k ≤ y) ∧
  (x/2 ≤ (opt R:ℝ)/Moment.sdp R ∧ (opt R:ℝ)/Moment.sdp R ≤ y) ∧
  (x/(2*t) ≤ (opt R:ℝ)/sosValue R t ∧ (opt R:ℝ)/sosValue R t ≤ y)

theorem sandwich (p : allThree R k t) (l : x ≤ gap R) (u : gap R ≤ y) :
    controls R k t x y :=
  ⟨⟨(div_le_div_of_nonneg_right l (Nat.cast_nonneg k)).trans p.1.1,p.1.2.trans u⟩,
    ⟨(div_le_div_of_nonneg_right l (by norm_num)).trans p.2.1.1,p.2.1.2.trans u⟩,
    ⟨(div_le_div_of_nonneg_right l (by positivity)).trans p.2.2.1,p.2.2.2.trans u⟩⟩

/-- 先选站点，再同时量化全部阶数。上界对每个输入成立。 -/
theorem joint :
    ∃ c C : ℝ, 0 < c ∧ 0 < C ∧ ∀ {d N : ℕ}, 0 < d → 2 ≤ N →
      (∃ (P : Fin N → Space d) (v : Fin N), Function.Injective P ∧ short P ((N:ℝ)^285) ∧
        ∀ {k t : ℕ}, 1 ≤ k → 1 ≤ t →
          controls (fromSite P v) k t (c*order d N) (C*order d N) ∧
          ∀ u, controls (graph P u) k t (c*order d N) (C*order d N)) ∧
      (∀ P : Fin N → Space d, Function.Injective P → ∀ {k t : ℕ}, 1 ≤ k → 1 ≤ t →
        (∀ v, controls (fromSite P v) k t 0 (C*order d N)) ∧
        ∀ u, controls (graph P u) k t 0 (C*order d N)) := by
  obtain ⟨c,C,i,j,H⟩ := Navigation16.joint
  refine ⟨c,C,i,j,?_⟩
  intro d N p q
  obtain ⟨⟨P,v,h,f,_,r,s⟩,U⟩ := H p q
  constructor
  · refine ⟨P,v,h,f,?_⟩
    intro k t a b
    obtain ⟨A,B⟩ := navigation q h a b
    exact ⟨sandwich (A v) r ((U P h).1 v),fun u => sandwich (B u) (s u) ((U P h).2 u)⟩
  intro Q e k t a b
  let _ : Nontrivial (Fin N) := Fintype.one_lt_card_iff_nontrivial.mp
    (by rw [Fintype.card_fin];exact q)
  obtain ⟨A,B⟩ := navigation q e a b
  obtain ⟨l,m⟩ := trivial_gaps e
  exact ⟨fun w => sandwich (A w) (zero_le_one.trans (l w).1) ((U Q e).1 w),
    fun u => sandwich (B u) (zero_le_one.trans (m u).1) ((U Q e).2 u)⟩


end
end EpsNets3D.Transversals.Bernoulli16
