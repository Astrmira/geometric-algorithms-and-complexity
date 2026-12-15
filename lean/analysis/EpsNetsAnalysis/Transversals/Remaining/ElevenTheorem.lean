module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenValence
public import EpsNetsAnalysis.Transversals.Remaining.ElevenConvex
public import EpsNetsAnalysis.Transversals.Remaining.ElevenExtremum
public import EpsNetsAnalysis.Transversals.Resolution.End

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav Resolution

-- 七个分支均由几何前提生成初始行，并且都有到空子句的内核证明。
theorem impossible : Obstruction := by
  let W : ℕ → ℕ → ℕ
    | 3 => m3_word
    | 4 => m4_word
    | 5 => m5_word
    | 6 => m6_word
    | 7 => m7_word
    | 8 => m8_word
    | 9 => m9_word
    | _ => fun _ => 0
  let N : ℕ → ℕ
    | 3 => m3_length
    | 4 => m4_length
    | 5 => m5_length
    | 6 => m6_length
    | 7 => m7_length
    | 8 => m8_length
    | 9 => m9_length
    | _ => 0
  intro I _ v g c
  exact by_valence W N m3_impossible m4_impossible m5_impossible m6_impossible
    m7_impossible m8_impossible m9_impossible v g c

theorem convex_obstruction {I : Type} [Fintype I] (v : I → Space 4)
    (n : Fintype.card I = 11) (extreme : ConvexIndependent ℝ v) :
    ∃ S : Finset I, S.card = 4 ∧ convex_free v S :=
  real_four impossible v n (vertex_of_independent extreme)

theorem convex_multiplicity {I : Type} [Fintype I] (v : I → Space 4)
    (h : ConvexIndependent ℝ v) (k : 11 ≤ Fintype.card I) :
    (Fintype.card I).choose 4 ≤
      ((univ.powersetCard 4).filter (convex_free v)).card * (11 : ℕ).choose 4 :=
  convex_count_of impossible h k

theorem lifted_obstruction : ElevenObstruction := restrict_eleven impossible

theorem all_samples (P : Finset Point) (h : 11 ≤ P.card) :
    ∃ S ⊆ P, S.card = P.card - 4 ∧ ∀ B : ContinuousBall3 ℝ,
       3 ≤ (P.filter B.contains).card → ∃ x ∈ S, B.contains x :=
  upper lifted_obstruction P h

theorem multiplicity (P : Finset Point) (h : 11 ≤ P.card) :
    P.card.choose 4 ≤ (freeFours P).card * (11 : ℕ).choose 4 :=
  multiplicity_of lifted_obstruction P h

theorem exact_values (n : ℕ) (lo : 11 ≤ n) (hi : n ≤ 15) :
    (∀ P : Finset Point, P.card = n →
      ∃ S ⊆ P, S.card = n-4 ∧ ∀ B : ContinuousBall3 ℝ,
       3 ≤ (P.filter B.contains).card → ∃ x ∈ S, B.contains x) ∧
    (∃ Q : Finset Point, Q.card = n ∧
      ∀ S ⊆ Q, S.card < n - 4 → ∃ B : ContinuousBall3 ℝ,
        (Q.filter B.contains).card = 3 ∧ Disjoint S (Q.filter B.contains)) :=
  exact_window lifted_obstruction n lo hi


-- 直接对应论文的整数极值表达式，包含门槛等号。
theorem H_upper (n : ℕ) (lo : 11 ≤ n) :
    H (ContinuousBall3.contains (F := ℝ)) n 3 ≤ n - 4 :=
  H_bound_of lifted_obstruction n lo

theorem H_exact (n : ℕ) (lo : 11 ≤ n) (hi : n ≤ 15) :
    H (ContinuousBall3.contains (F := ℝ)) n 3 = n - 4 :=
  H_exact_of lifted_obstruction n lo hi

end
end EpsNets3D.Transversals.Eleven
