module

public import EpsNetsAnalysis.Transversals.Thin.Sum
public import EpsNetsAnalysis.Transversals.Thin.Degree

@[expose] public section

namespace EpsNets3D.Transversals.Thin
noncomputable section
open scoped Classical
open Finset


open Real
variable {V X : Type} {M : V → X → Prop} {I J A B E H : Finset V}
  {i : V} {x : X} {p s : ℝ} {k n m L : ℕ}

variable [Fintype X]

def heavy (M : V → X → Prop) (I : Finset V) (k : ℕ) :=
  (views M I).filter fun E => k ≤ E.card

def lost (M : V → X → Prop) (I : Finset V) (m n : ℕ) (S : Finset V) :=
  (heavy M I (threshold m (n+1))).filter fun E => (E ∩ S).card < threshold m n

def loss (I : Finset V) (m n : ℕ) (E : Finset V) :=
  event I (chance n) (fun S => (E ∩ S).card < threshold m n)

theorem Simple.one (g : Simple M L) (a : 0 < m) (u : (L:ℝ) ≤ exp m) (I : Finset V) (n k : ℕ) :
    let W := heavy M I (threshold m (n+1))
    ∑ E ∈ W.filter (fun S => S.card = k), loss I m n E ≤ I.card*toll n*weight k := by
  intro W
  let B := W.filter (fun S => S.card = k)
  have t : 0 ≤ toll n := by unfold toll;positivity
  by_cases r : threshold m (n+1) ≤ k
  · have p : 0 < k := (threshold_pos a _).trans_le r
    have s : B ⊆ exactRows M I k := by
      intro T b
      obtain ⟨j,l⟩ := mem_filter.mp b
      exact mem_filter.mpr ⟨(mem_filter.mp j).1,l⟩
    have c : (B.card:ℝ) ≤ I.card*(16*(L:ℝ)*k+2)^9 := by
      exact_mod_cast (card_le_card s).trans (g.exact p I)
    calc
      _ ≤ ∑ _ ∈ B, exp (-(rate n*k)) := by
        apply sum_le_sum
        intro T h
        obtain ⟨j,l⟩ := mem_filter.mp h
        rw [←l]
        exact tail_step (sub (mem_filter.mp j).1) (mem_filter.mp j).2
      _ ≤ _ := by
        rw [sum_const,nsmul_eq_mul]
        apply (mul_le_mul_of_nonneg_right c (exp_pos _).le).trans
        rw [mul_assoc,mul_assoc (I.card:ℝ)]
        exact mul_le_mul_of_nonneg_left (pay a u r) (Nat.cast_nonneg _)
  have v : B = ∅ := by
    apply eq_empty_iff_forall_notMem.mpr
    intro E e
    obtain ⟨p,b⟩ := mem_filter.mp e
    exact r ((mem_filter.mp p).2.trans_eq b)
  change ∑ E ∈ B, _ ≤ _
  rw [v,sum_empty]
  exact mul_nonneg (mul_nonneg (Nat.cast_nonneg _) t) (weight_le _)

theorem Simple.total (g : Simple M L) (a : 0 < m) (u : (L:ℝ) ≤ exp m)
    (I : Finset V) (n : ℕ) :
    avg I (chance n) (fun S => (lost M I m n S).card) ≤ I.card*toll n := by
  let W := heavy M I (threshold m (n+1))
  have h : ∀ E ∈ W, E.card ∈ range (I.card+1) :=
    fun E p => mem_range.mpr (Nat.lt_succ_of_le (card_le_card (sub (mem_filter.mp p).1)))
  have e : avg I (chance n) (fun S => (lost M I m n S).card) =
      ∑ E ∈ W, loss I m n E := by
    refine Eq.trans ?_ (avg_count I (chance n) W (fun E S => (E ∩ S).card < threshold m n))
    apply congrArg (avg I (chance n))
    funext S
    apply congrArg (fun T : Finset (Finset V) => (T.card:ℝ))
    unfold lost
    congr 1
  rw [e,←sum_fiberwise_of_maps_to h]
  apply (sum_le_sum (fun k _ => g.one a u I n k)).trans
  rw [←mul_sum]
  exact mul_le_of_le_one_right (by unfold toll;positivity) (mass_bound _)

end
end EpsNets3D.Transversals.Thin
