module

public import EpsNetsAnalysis.Transversals.Fusion16.Allocate
public import EpsNetsAnalysis.Transversals.Shared.Upper

@[expose] public section

namespace EpsNets3D.Transversals.Fusion16
noncomputable section
open scoped Classical
open Finset

open Real Shared Nav

variable {I J A B X U V W Y : Type} {n d k m : ℕ} {u : Bool} {a b H F Z : ℝ}


variable [LinearOrder V] [Fintype V] {P : V → Space d}

omit [Fintype V] [LinearOrder V] in
theorem progresses {v : V} {x y : Dest v} :
    fromSite P v x y ↔ dist (P x.val) (P y.val) < dist (P v) (P y.val) := by
  rw [fromSite,Eucl,move,move,edge_iff,dist_sub_right,dist_zero_left,←dist_eq_norm,dist_comm (P y.val)]

theorem global_lp (h : Function.Injective P) (u : Bool) :
    lp (graph P u) ≤ ∑ v,lp (fromSite P v) := by
  choose w ok cost using fun v => (shifted h v).solvable.optimal
  choose f g using fun (v : V) (x : Dest v) => link v x u
  let c (x : (v : V) × Dest v) := w x.1 x.2
  let e (x : (v : V) × Dest v) := f x.1 x.2
  have a : ∀ x,0 ≤ c x := fun x => (ok x.1).lo _
  have p : Lim (graph P u) (allocate e c) := by
    intro j
    rw [balance,load,sum_filter,Fintype.sum_sigma]
    let y : Dest (origin j) := ⟨j.val.2,j.property⟩
    refine ((ok (origin j)).hit y).trans ?_
    refine le_trans ?_ (single_le_sum
      (f:=fun i => ∑ x : Dest i, if (graph P u ∘ e) ⟨i,x⟩ j then c ⟨i,x⟩ else 0)
      (fun i _ => sum_nonneg fun x _ => by split;exact a _;exact le_rfl) (mem_univ (origin j)))
    rw [load,sum_filter]
    apply sum_le_sum
    intro x _
    have b : (graph P u ∘ e) ⟨origin j,x⟩ j ↔ fromSite P (origin j) x y := by
      change edge (step P (origin j) (f (origin j) x)) (P j.val.2-P (origin j)) ↔ _
      rw [moves (g (origin j) x)]
      rfl
    change (if fromSite P (origin j) x y then w (origin j) x else 0) ≤
      if (graph P u ∘ e) ⟨origin j,x⟩ j then w (origin j) x else 0
    rw [b]
  refine (total_le (payment a e) p).trans_eq ?_
  rw [allocated,Fintype.sum_sigma]
  exact sum_congr rfl fun v _ => cost v

omit [Fintype V] in
theorem same_link {v w v' w' : V} {i : Link V u} (a : goes i v w) (b : goes i v' w') :
    (v=v' ∧ w=w') ∨ (v=w' ∧ w=v') := by
  rcases a with ⟨rfl,rfl⟩|⟨_,rfl,rfl⟩ <;> rcases b with ⟨rfl,rfl⟩|⟨_,rfl,rfl⟩ <;> simp

omit [Fintype V] in
theorem opposite {v v' w w' : V} {i : Link V u} (a : goes i v w) (b : goes i v' w')
    (h : v ≠ w') : v=v' ∧ w=w' :=
  (same_link a b).resolve_right fun e => h e.1

end
end EpsNets3D.Transversals.Fusion16
