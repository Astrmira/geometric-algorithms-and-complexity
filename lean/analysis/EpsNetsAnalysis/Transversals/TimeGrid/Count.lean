module

public import EpsNetsAnalysis.Transversals.TimeGrid.Bands
public import EpsNetsAnalysis.Transversals.TimeGrid.Clean

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}

variable {A Y Z : Finset I} {f : I → ℕ} {R : I → ℕ → ℕ → ℝ}
  {w h z e : ℝ} {x y : I}


variable {levels : ℕ → ℝ}

theorem transpose (X : Finset I) (L : ℕ) (E : ℕ → I → Prop) :
    ∑ i ∈ range L,((X.filter (E i)).card:ℝ) =
    ∑ x ∈ X,(((range L).filter fun i => E i x).card:ℝ) := by
  have g (i) : ((X.filter (E i)).card:ℝ) = ∑ x ∈ X,if E i x then (1:ℝ) else 0 := by
    rw [←sum_filter,sum_const,nsmul_eq_mul,mul_one]
  simp_rw [g]
  rw [sum_comm]
  exact sum_congr rfl fun x _ => by rw [←sum_filter,sum_const,nsmul_eq_mul,mul_one]

def low (M K : ℝ) (R : I → ℕ → ℕ → ℝ) (x : I) := first M K (R x)
def high (M K : ℝ) (R : I → ℕ → ℕ → ℝ) (x : I) := second M K (R x)

theorem Step.row_count (c : Step n B M K W δ) (g : Spaced levels L)
    (q : M ≤ ((n*B:ℕ):ℝ)) (a : ℕ) (X : Finset I) (R : I → ℕ → ℕ → ℝ) :
    (∑ i ∈ range L,((X.filter fun x => exceptional n B a M K δ (levels i) (R x)).card:ℝ)) ≤
      X.card*(133*width n B M) +
      (bad X (low M K R) (high M K R) a n B δ).card*(133*M*((n*B:ℕ):ℝ)) := by
  rw [transpose]
  apply (sum_le_sum (s:=X) fun x _ => c.exception_cost g q a (R x)).trans_eq
  rw [sum_add_distrib,sum_const,nsmul_eq_mul,←sum_filter,sum_const,nsmul_eq_mul]
  rfl

theorem Step.band_count [DecidableEq I] (c : Step n B M K W δ) (g : Spaced levels L)
    (q : M ≤ ((n*B:ℕ):ℝ)) (m : ℕ) (X : Finset I) (R : I → ℕ → ℕ → ℝ) :
    (∑ i ∈ range L,((outliers X R m n B M K δ (levels i)).card:ℝ)) ≤
      m*(X.card*(133*width n B M)) +
      waste X (low M K R) (high M K R) m n B δ*(133*M*((n*B:ℕ):ℝ)) := by
  let E := fun i j => X.filter fun x => exceptional n B (j*(n*B)) M K δ (levels i) (R x)
  have t (i) (_ : i ∈ range L) :
      ((outliers X R m n B M K δ (levels i)).card:ℝ) ≤ ∑ j ∈ range m,((E i j).card:ℝ) := by
    have e : outliers X R m n B M K δ (levels i) ⊆ (range m).biUnion (E i) := by
      intro x r
      obtain ⟨v,j,u,w⟩ := mem_filter.mp r
      exact mem_biUnion.mpr ⟨j,u,mem_filter.mpr ⟨v,w⟩⟩
    rw [←Nat.cast_sum]
    exact Nat.cast_le.mpr ((card_le_card e).trans (card_biUnion_le ..))
  apply (sum_le_sum t).trans
  rw [sum_comm]
  apply (sum_le_sum (s:=range m) fun j _ => c.row_count g q (j*(n*B)) X R).trans_eq
  rw [sum_add_distrib,sum_const,card_range,nsmul_eq_mul,←sum_mul]
  rfl

theorem Step.charged [DecidableEq I] (c : Step n B M K W δ) (g : Spaced levels L)
    (q : M ≤ ((n*B:ℕ):ℝ)) (e : m*(n*B)=D)
    (h : waste X (low M K R) (high M K R) m n B δ*((n*B:ℕ):ℝ)*M^2 ≤ (X.card:ℝ)*D) :
    M*(∑ i ∈ range L,((outliers X R m n B M K δ (levels i)).card:ℝ)) ≤
      266*X.card*D := by
  have t : 0 < M := by linarith [c.cap]
  have b := mul_le_mul_of_nonneg_left (c.band_count g q m X R) t.le
  have v : M*(m*(X.card*(133*width n B M)))=133*X.card*D := by
    rw [width,←e]
    push_cast
    field_simp
  rw [mul_add,v] at b
  linarith only [b,h]

end
end EpsNets3D.Transversals.TimeGrid
