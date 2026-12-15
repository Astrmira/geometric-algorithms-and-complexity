module

public import EpsNetsAnalysis.Transversals.Rows.Window
public import EpsNetsAnalysis.Transversals.Multi.Sites

@[expose] public section

namespace EpsNets3D.Transversals.Rows
noncomputable section
open scoped Classical
open Finset

open Real
variable {I X T : Type} [LinearOrder T] {S U V W : Finset I} {F G : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {s t a b c : ℝ} {m n r k p : ℕ}


variable {R : Point → I → Prop}

def allTests (S : Finset I) (R : Point → I → Prop) :=
  S.powerset.filter fun W => ∃ p : Point, S.filter (R p)=W

theorem representatives (S : Finset I) (R : Point → I → Prop) :
    ∃ q : allTests S R → Point,∀ p : Point,∃ z, S.filter (R p)=S.filter (R (q z)) := by
  choose q e using fun z : allTests S R => (mem_filter.mp z.property).2
  refine ⟨q,fun p => ?_⟩
  have u : S.filter (R p) ∈ allTests S R :=
    mem_filter.mpr ⟨mem_powerset.mpr (filter_subset _ _),p,rfl⟩
  exact ⟨⟨_,u⟩,(e ⟨_,u⟩).symm⟩

theorem to_net {q : X → Point} (v : ∀ p,∃ z,S.filter (R p)=S.filter (R (q z)))
    (a : 0 < r) (n : 0 < S.card) :
    smallestStrongNet R ((r:ℝ)/S.card) S ≤
      price S (fun i z => R (q z) i) (fun _ => 1) r := by
  obtain ⟨V,g,c⟩ := attain (by positivity : 0 < (r:ℝ)) S (fun i z => R (q z) i) (fun _ => 1)
  have b : StrongNetAtLeast R ((r:ℝ)/S.card) S V := by
    refine ⟨g.1,fun p h => ?_⟩
    obtain ⟨z,u⟩ := v p
    rw [div_mul_cancel₀ _ (by positivity),u] at h
    have e : (r:ℝ) ≤ depth S (fun i z => R (q z) i) (fun _ => 1) z := by
      rw [depth_filter,sum_const,nsmul_eq_mul,mul_one]
      exact h
    obtain ⟨i,m,k⟩ := g.2 z e
    have l : i ∈ S.filter (R p) := by rw [u];exact mem_filter.mpr ⟨g.1 m,k⟩
    exact ⟨i,m,(mem_filter.mp l).2⟩
  exact Nat.sInf_le (show price S (fun i z => R (q z) i) (fun _ => 1) r ∈
    {z | ∃ U,StrongNetAtLeast R ((r:ℝ)/S.card) S U ∧ U.card=z} from ⟨V,b,c⟩)

/-- 任意轴平行矩形，边界取舍可逐个决定。所有实平面位置都参与覆盖。 -/
theorem integral (S : Finset I) (v : ∀ i,AxisRect {p | R p i})
    (n : 0 < S.card) (e : 2*S.card < 2^(2^k)) :
    (∑ r ∈ Icc 1 S.card, (smallestStrongNet R ((r:ℝ)/S.card) S:ℝ)) ≤ rate k*S.card := by
  obtain ⟨q,g⟩ := representatives S R
  have a := weighted q v (w:=fun _ => 1) (fun _ _ => zero_le_one) e S.card
  rw [sum_const,nsmul_eq_mul,mul_one] at a
  exact (sum_le_sum fun _ m => Nat.cast_le.mpr (to_net g (mem_Icc.mp m).1 n)).trans a

theorem sample (v : ∀ i,AxisRect {p | R p i}) {D : I → Prop} {N : ℕ}
    (n : 0 < N) (e : 2*N < 2^(2^k)) (P : Multi.Sites D N) :
    (∑ r ∈ Icc 1 N,(Multi.tau R P r:ℝ)) ≤ rate k*N := by
  have h := P.property.1
  have b := integral P.val v (n.trans_eq h.symm) (by rwa [h])
  rw [h] at b
  exact b


end
end EpsNets3D.Transversals.Rows
