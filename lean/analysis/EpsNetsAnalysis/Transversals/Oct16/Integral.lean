module

public import EpsNetsAnalysis.Transversals.Oct16.Denominators
public import EpsNetsAnalysis.Transversals.Oct16.Distinct

@[expose] public section

namespace EpsNets3D.Transversals.Oct16
noncomputable section
open scoped Classical
open Finset

open Real Nav BinaryGrid Grid Embedding16 Fusion16
variable {k b d n i j : ℕ} {I J A : Type} {x y z u v t w : ℝ}

variable {R : ℝ}

open Dyadic16
variable {D V U F : ℝ} {p : 1 ≤ k}

def multiplier (b k : ℕ) := 116*(radix k)^2*(big b k)^30
def point (p : 1 ≤ k) (i : Site b p) := multiplier b k • vector p i

theorem scalar (g : 1 ≤ b) (p : 1 ≤ k) : 0 < multiplier b k := by
  have w := big_enough g p
  have t := radix_one k
  unfold multiplier
  positivity

theorem integral (h : 1 ≤ b) (p : 1 ≤ k) (i : Site b p) (j : Axis b) : exactZ (point p i j) := by
  have a : 0 < big b k := by linarith [big_enough h p]
  have d := zero_lt_one.trans_le (radix_one k)
  rcases i with x|q <;> rcases j with l|⟨s,l⟩
  · exact whole_head a d (integral_big ..) (integral_radix _) (integral_radix _) (integral_digit ..) l
  · simp only [point,Pi.smul_apply,smul_eq_mul,vector,Sum.elim_inl,label,pair,Sum.elim_inr,singleBlock]
    split
    · exact whole_tail a (integral_big ..) (integral_radix k) (integral_digit ..) _ _
    exact ⟨0,by simp⟩
  · exact whole_common a (integral_big ..) (integral_radix k) (integral_digit ..) _
  exact whole_ask a (integral_big ..) (integral_radix k) (integral_digit ..) _ _

theorem small_vector (h : 1 ≤ b) (p : 1 ≤ k) (i : Site b p) (j : Axis b) :
    |vector p i j| ≤ (big b k)^41 := by
  have m := big_enough h p
  have g : 2 ≤ big b k := by linarith
  rcases i with i|a
  · have a := near_two m (near_label h p i j) (pole_size _)
    exact a.trans (g.trans (le_self_pow₀ (by linarith) (by decide)))
  change |big b k ^ 40 * ask a.val j| ≤ _
  rw [abs_mul,abs_of_nonneg (by positivity),pow_succ _ 40]
  exact mul_le_mul_of_nonneg_left ((near_two m (near_ask h p a.val j) (direct_size _ _)).trans g)
    (by positivity)

theorem bound (h : 1 ≤ b) (p : 1 ≤ k) (i : Site b p) (j : Axis b) :
    |point p i j| ≤ (big b k)^80 := by
  have m := big_enough h p
  have w : Embedding16.budget (big b k) 3 116 := by
    unfold Embedding16.budget
    rw [abs_of_pos (by norm_num)]
    nlinarith [pow_le_pow_left₀ (by norm_num) m 3]
  have q := one_budget ((abs_of_pos (zero_lt_one.trans_le (radix_one k))).le.trans (radix_le h k))
  have t := ((w.mul (q.pow 2)).mul (power_budget (by linarith) 30))
  have v : Embedding16.budget (big b k) 41 (vector p i j) := small_vector h p i j
  exact (t.mul v).mono (by linarith) (by decide)

theorem separate (h : 1 ≤ b) (p : 1 ≤ k) : Function.Injective (point (b:=b) p) := by
  intro i j v
  exact inj h p (funext fun x => mul_left_cancel₀ (scalar h p).ne' (congrFun v x))

theorem signed (p : 1 ≤ k) (i j : Site b p) :
    margin (point p i) (point p j) = (multiplier b k)^2 * margin (vector p i) (vector p j) := by
  simp only [point,margin,dot_scale_left,dot_scale_right]
  ring

def encoded (h : 1 ≤ b) (p : 1 ≤ k) :
    Encoded (narrow p) (broad (b:=b) p) (Axis b) ((big b k)^80) where
  position := point p
  injective := separate h p
  integral := integral h p
  bounded := bound h p
  proof := by
    have l := sq_pos_of_pos (scalar h p)
    constructor
    · intro i j q
      refine (Transfer16.unit_margin (integral h p i) (integral h p j)).1 ?_
      rw [signed]
      exact mul_pos l (yes h p _ _ q)
    intro i j q
    refine (Transfer16.unit_margin (integral h p i) (integral h p j)).2 ?_
    rw [signed]
    exact mul_neg_of_pos_of_neg l (no h p _ _ q)

end
end EpsNets3D.Transversals.Oct16
