module

public import EpsNetsAnalysis.FiniteBallTables
public import EpsNetsAnalysis.Transversals.Navigation.Core

@[expose] public section
namespace EpsNets3D.Transversals.BallCert
noncomputable section
open Finset
open scoped Classical

abbrev P := ℝ × ℝ × ℝ

def q (x : P) := x.1^2 + x.2.1^2 + x.2.2^2

def distSq (c x : P) :=
  (x.1-c.1)^2 + (x.2.1-c.2.1)^2 + (x.2.2-c.2.2)^2

theorem test (B : ContinuousBall3 ℝ) (x : P) :
    B.contains x ↔ distSq (B.cx,B.cy,B.cz) x < B.rSq := by
  simp [distSq, ContinuousBall3.contains, pow_two]

-- 每行比较未选点和已选点。转成同分母后仍只需要非负权重。
structure Cert (U S : Finset P) where
  N : ℕ
  x : Fin N → P
  y : Fin N → P
  w : Fin N → ℝ
  inside : ∀ i, x i ∈ U
  outside : ∀ i, y i ∈ S
  lo : ∀ i, 0 ≤ w i
  total : (∑ i, w i) = 1
  cancelX : (∑ i, w i * ((y i).1 - (x i).1)) = 0
  cancelY : (∑ i, w i * ((y i).2.1 - (x i).2.1)) = 0
  cancelZ : (∑ i, w i * ((y i).2.2 - (x i).2.2)) = 0
  bound : (∑ i, w i * (q (y i) - q (x i))) ≤ 0

variable {U S X : Finset P}

theorem Cert.impossible (D : Cert U S) (B : ContinuousBall3 ℝ)
    (hit : ∀ x ∈ U, B.contains x) (miss : ∀ y ∈ S, ¬B.contains y) : False := by
  let c : P := (B.cx,B.cy,B.cz)
  let diff (i : Fin D.N) := distSq c (D.y i) - distSq c (D.x i)
  have gap (i) : 0 < diff i := by
    have a := (test B _).mp (hit _ (D.inside i))
    have b := le_of_not_gt (fun h => miss _ (D.outside i) ((test B _).mpr h))
    exact sub_pos.mpr (a.trans_le b)
  have positive : ∃ i, 0 < D.w i := by
    by_contra! n
    have b := sum_nonpos (s:=univ) (fun i _ => n i)
    linarith [D.total]
  obtain ⟨i,hi⟩ := positive
  have total : 0 < ∑ i, D.w i * diff i :=
    sum_pos' (fun j _ => mul_nonneg (D.lo _) (gap j).le)
      ⟨i,mem_univ _,mul_pos hi (gap i)⟩
  have expand (i) : D.w i * diff i =
      D.w i * (q (D.y i) - q (D.x i)) -
      (2*c.1)*(D.w i*((D.y i).1-(D.x i).1)) -
      (2*c.2.1)*(D.w i*((D.y i).2.1-(D.x i).2.1)) -
      (2*c.2.2)*(D.w i*((D.y i).2.2-(D.x i).2.2)) := by
    unfold diff distSq q
    ring
  simp only [expand, sum_sub_distrib, ← mul_sum, D.cancelX,D.cancelY,D.cancelZ,
    mul_zero,sub_zero] at total
  exact (not_lt_of_ge D.bound) total

/-- 每个三元组允许使用其子支撑上的一份证书，结论量化所有真实开球。 -/
theorem all_centers (S X : Finset P)
    (certs : ∀ U ⊆ X \ S, U.card = 3 → Nonempty (Cert U S)) :
    ∀ B : ContinuousBall3 ℝ, 3 ≤ (X.filter B.contains).card →
      ∃ x ∈ S, B.contains x := by
  intro B h
  by_contra! miss
  obtain ⟨U,hu,n⟩ := exists_subset_card_eq h
  have m : U ⊆ X \ S := by
    intro x hx
    obtain ⟨a,b⟩ := mem_filter.mp (hu hx)
    exact mem_sdiff.mpr ⟨a,fun c => miss _ c b⟩
  obtain ⟨D⟩ := certs U m n
  exact D.impossible B (fun x hx => (mem_filter.mp (hu hx)).2) miss

end
end EpsNets3D.Transversals.BallCert
