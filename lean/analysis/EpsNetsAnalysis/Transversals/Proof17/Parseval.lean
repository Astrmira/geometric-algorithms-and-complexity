module

public import EpsNetsAnalysis.Transversals.Proof17.Transform

@[expose] public section
namespace EpsNets3D.Transversals.Records.Stair
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A B K : Type} {d k : ℕ} [DecidableEq A] [Fintype A]  [Field K]
  {G : Gallery A B d} {θ : Fin d → A → K} {V W : Multiset A → K} [CharP K 2]

/-- 特征二的平方根变换保持最高阶平衡关系。这里按多重集写出
    Parseval–Rayleigh 恒等式的齐次形式，只需比例关系，无须归一化。 -/
theorem transformed (h : Stress G θ d V) : Stress G θ d (transform θ V) := by
  constructor
  · intro M n b
    by_contra q
    refine b (sum_eq_zero fun f _ => ?_)
    have v : rootPart V (M+counts f) = 0 := by
      by_contra t
      obtain ⟨D,y,l⟩ := root_eq t
      have c := congrArg Multiset.card y
      rw [Multiset.card_add,Multiset.card_add,count_size,Fintype.card_fin] at c
      obtain ⟨i,u⟩ := h.face D (by omega) l
      have e := congrArg Multiset.toFinset y
      rw [Multiset.toFinset_add,Multiset.toFinset_add,union_idempotent] at e
      exact q ⟨i,subset_union_left.trans (e.le.trans u)⟩
    rw [v];simp
  intro M n r
  simp_rw [fun a => split_row θ V (M+{a}) r,mul_sum]
  rw [sum_comm]
  refine sum_eq_zero fun f _ => ?_
  let p := ∏ i, θ i.val (f i)
  have z := root_balance (θ r) V (M+counts f) (fun T e => h.balance T (by
    have t := drop_size r f
    have c := congrArg Multiset.card e
    rw [Multiset.card_add,Multiset.card_add] at c
    omega) r)
  refine Eq.trans (b:=p*0) ?_ (mul_zero _)
  rw [← z,mul_sum]
  refine sum_congr rfl fun a _ => ?_
  rw [mul_sum]
  refine sum_congr rfl fun b _ => ?_
  rw [add_right_comm M {a} (counts f)]
  unfold p
  ring

end
end EpsNets3D.Transversals.Records.Stair
