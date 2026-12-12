module

public import EpsNetsAnalysis.CommonScales
public import EpsNetsAnalysis.BinaryAspect

@[expose] public section

namespace EpsNets3D.Substitution
noncomputable section
open scoped Classical
open Finset

open BinaryGrid


theorem layer_bounds {d : ℕ} (hd : 1 ≤ d) :
    2^d ≤ (labels d).card ∧ (labels d).card ≤ 2^(2*d) := by
  have h := labels_card hd
  have a : d+3 ≤ 4*2^d := by
    have := Nat.lt_two_pow_self (n := d)
    omega
  rw [two_mul,pow_add]
  constructor
  · linarith only [h,Nat.mul_le_mul_right (2^d) hd]
  linarith only [h,Nat.mul_le_mul_right (2^d) a]

def depths : ℕ → List ℕ
  | 0 => []
  | k+1 => depths k ++ [2^(k+1)]

theorem depths_pos (k : ℕ) : ∀ d ∈ depths k, 1 ≤ d := by
  induction k with
  | zero => simp [depths]
  | succ k ih =>
    intro d hd
    rw [depths,List.mem_append,List.mem_singleton] at hd
    rcases hd with h|rfl
    · exact ih _ h
    exact Nat.succ_le_of_lt (by positivity)

theorem depth_split {j k : ℕ} (h : j < k) :
    ∃ r, depths k = depths j ++ 2^(j+1)::r := by
  induction k with
  | zero => omega
  | succ k ih =>
    by_cases e : j = k
    · subst j; exact ⟨[],rfl⟩
    obtain ⟨r,hr⟩ := ih (by omega)
    exact ⟨r ++ [2^(k+1)],by rw [depths,hr,List.append_assoc,List.cons_append]⟩

def count (k : ℕ) := mass (depths k)
def den (k : ℕ) := count k * 2^(2^(k+1))

theorem count_step (k : ℕ) : count (k+1) = count k * (labels (2^(k+1))).card := by
  have aux (l : List ℕ) (d : ℕ) : mass (l ++ [d]) = mass l * (labels d).card := by
    induction l with
    | nil => simp [mass]
    | cons _ _ ih => simp only [List.cons_append,mass,ih,mul_assoc]
  exact aux _ _

theorem count_bounds (k : ℕ) :
    2^(2*(2^k-1)) ≤ count k ∧ count k ≤ 2^(4*(2^k-1)) := by
  induction k with
  | zero => simp [count,depths,mass]
  | succ k ih =>
    have h := layer_bounds (d := 2^(k+1)) (by exact Nat.succ_le_of_lt (by positivity))
    have a := Nat.mul_le_mul ih.1 h.1
    have b := Nat.mul_le_mul ih.2 h.2
    rw [← pow_add] at a b
    rw [count_step]
    have p : 0 < (2:ℕ)^k := by positivity
    rw [show 2*(2^(k+1)-1) = 2*(2^k-1)+2^(k+1) by rw [pow_succ]; omega,
        show 4*(2^(k+1)-1) = 4*(2^k-1)+2*2^(k+1) by rw [pow_succ]; omega]
    exact ⟨a,b⟩

theorem den_strict : StrictMono den := by
  apply strictMono_nat_of_lt_succ
  intro j
  unfold den
  rw [count_step]
  have a : 0 < count j := mass_pos _
  have b : 0 < (labels (2^(j+1))).card := card_pos.mpr ⟨(0,0,0),by simp⟩
  refine lt_of_lt_of_le ?_ (Nat.mul_le_mul_right _ (Nat.le_mul_of_pos_right (count j) b))
  exact Nat.mul_lt_mul_of_pos_left
    (pow_lt_pow_right₀ (by decide) (pow_lt_pow_right₀ (by decide) (Nat.lt_succ_self _))) a

theorem den_bound (j : ℕ) : lg (den j) ≤ 3*(2:ℝ)^(j+1) := by
  have u : den j ≤ 2^(3*2^(j+1)) := by
    apply (Nat.mul_le_mul_right _ (count_bounds j).2).trans
    rw [← pow_add]
    exact Nat.pow_le_pow_right (by decide) (by rw [pow_succ]; omega)
  have p : 0 < den j := Nat.mul_pos (mass_pos _) (by positivity)
  have e := lg_mono (Nat.cast_pos.mpr p)
    (by exact_mod_cast u : (den j:ℝ) ≤ 2^(3*2^(j+1)))
  rw [lg_pow] at e
  push_cast at e
  exact e


def milestones {α ρ : Type} (R : ρ → α → Prop) (k : ℕ) :=
  ∃ P : Finset α, P.card = count k ∧ ∀ j < k, ∀ N,
    StrongNet R (1/(den j:ℝ)) P N → lg (den j)/24 ≤ (1/(den j:ℝ))*N.card ∧
    count (j+1) ≤ 2*N.card

theorem at_depths {α ρ : Type} {R : ρ → α → Prop} (k : ℕ)
    (h : ∃ P : Finset α, P.card = mass (depths k) ∧
      ∀ l d r, depths k = l ++ d::r → ∀ N,
        StrongNet R (1/((mass l:ℝ)*2^d)) P N → mass l*(labels d).card ≤ 2*N.card) :
    milestones R k := by
  obtain ⟨P,hP,u⟩ := h
  refine ⟨P,hP,?_⟩
  intro j hj N hn
  obtain ⟨r,hr⟩ := depth_split hj
  unfold den count at hn ⊢
  push_cast at hn ⊢
  have z := u (depths j) _ r hr N hn
  have t := scale_constant (Nat.succ_le_of_lt (by positivity)) (mass_pos _) z
  push_cast at t
  constructor
  · have g := den_bound j
    unfold den count at g
    push_cast at g
    linarith only [t,g]
  change count (j+1) ≤ _
  rwa [count_step]

/-- 同一底集的不同阈值。点数随阶段数呈双指数增长，分母严格递增。 -/
theorem doubling_scales (k : ℕ) :
    milestones (ContinuousBall3.contains (F := ℝ)) k ∧
    milestones (ContinuousAxisEllipse2.contains (F := ℝ)) k := by
  obtain ⟨a,b⟩ := simultaneous_scales _ (depths_pos k)
  exact ⟨at_depths k a,at_depths k b⟩

end
end EpsNets3D.Substitution
