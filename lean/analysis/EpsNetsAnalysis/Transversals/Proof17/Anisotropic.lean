module

public import EpsNetsAnalysis.Transversals.Proof17.SquareTest

@[expose] public section
namespace EpsNets3D.Transversals.Records.Stair
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A B K : Type} {d k : ℕ} [DecidableEq A] [Fintype A] [Fintype B] [Field K]
  {G : Gallery A B d} {θ : Fin d → A → K} {V W : Multiset A → K}

variable {I : Type} [Fintype I] {D : I → Multiset A} {c : I → K} {L : A → K}

omit [Fintype B] in
theorem extended (h : Stress G θ d V) (L : A → K) (D : I → Multiset A) (c : I → K)
    (n : ∀ i, (D i).card+1+k = d) :
    Stress G θ k (extend V L D c) := by
  unfold extend
  refine Stress.combo (fun i => Stress.combo (fun a => ?_) L) c
  exact h.shift (D i + {a}) (by rw [Multiset.card_add,Multiset.card_singleton,n])

/-- 若乘以附加线性式后全部互补配对为零，则乘法前的配对也都为零。
    平衡函数只用到齐次比例关系，未引入行列式的定向约定。 -/
theorem pullback [CharP K 2] (q : FreeCols θ) (fresh : Fresh θ L)
    (h : Stress G θ d V) (v : ∀ i, V (G.tile i).val ≠ 0)
    (t : 2*k < d) (n : ∀ i, (D i).card = k)
    (z : ∀ M : Multiset A, M.card+(k+1)=d → extend V L D c M = 0)
    (U : Multiset A) (u : U.card+k=d) :
    (∑ i, c i * V (D i+U)) = 0 := by
  obtain ⟨a,M,f,e⟩ := split_counts (U+U) (d:=d) (by rw [Multiset.card_add];omega)
  have m := congrArg Multiset.card e
  simp only [Multiset.card_add,Multiset.card_singleton,count_size,Fintype.card_fin] at m
  have b := square_test (D:=D) (c:=c) (V:=V) (L:=L) M
    (fun i => z _ (by rw [Multiset.card_add,n];omega))
  obtain ⟨p,y⟩ := proportional q h (transformed h) v
  have w : (∑ i, c i ^ 2 * ∑ a, L a * transform θ V (D i+D i+{a}+M)) = 0 := by
    refine Eq.trans (b:=p * ∑ i, c i ^ 2 * ∑ a, L a * V (D i+D i+{a}+M)) ?_
      (by rw [b,mul_zero])
    simp_rw [mul_sum]
    refine sum_congr rfl fun i _ => sum_congr rfl fun a _ => ?_
    rw [y _ (by simp only [Multiset.card_add,Multiset.card_singleton,n];omega)]
    ring
  rw [square_expand] at w
  have j := fresh _ w a f
  refine Eq.trans (b:=∑ i, c i * rootPart V (D i+D i+{a}+M+counts f)) ?_ j
  refine sum_congr rfl fun i _ => ?_
  rw [show D i+D i+{a}+M+counts f = D i+U+(D i+U) from
    (show D i+D i+{a}+M+counts f = D i+D i+({a}+M+counts f) by ac_rfl).trans (by rw [← e];ac_rfl),
    root_double]

end
end EpsNets3D.Transversals.Records.Stair
