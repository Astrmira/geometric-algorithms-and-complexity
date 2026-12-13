module

public import EpsNetsAnalysis.Transversals.Cluster.Power

@[expose] public section

namespace EpsNets3D.Transversals.Cluster
noncomputable section
open scoped Classical
open Finset


open Nav
variable {i j : Label} {r t : Row} {m : ℕ} {a b c : Fin m} {e : Arc} {x y z : ℝ}

variable {p q : Particle m} {D F : Disk m} {R : Node m → Node m → Prop}

open Filter Topology
variable {w v : Site} {G H : Circle} {s t' δ : ℝ}

theorem direction_pos (i : Label) : 0 < (tangentDir i).x^2+(tangentDir i).y^2 := by
  unfold tangentDir
  dsimp
  exact_mod_cast directions i

theorem square (a b : Fin m) (h : a ≠ b) : 0 < ((a.val:ℝ)-b.val)^2-1/2 := by
  rcases lt_or_gt_of_ne h with l|l
  · have t : (a.val:ℝ)+1 ≤ b.val := by exact_mod_cast (show a.val+1≤b.val from l)
    nlinarith
  have t : (b.val:ℝ)+1 ≤ a.val := by exact_mod_cast (show b.val+1≤a.val from l)
  nlinarith

theorem incident (k : contact (idx D) p.1) (l : 0 < δ) :
    if blocks D p then power (test δ D) (point δ p) < 0
    else 0 < power (test δ D) (point δ p) := by
  obtain ⟨i,a⟩ := p
  rcases D with ⟨e,b⟩|u
  · change contact (key e) i at k
    rw [per_copy k]
    have u := positive (key e)
    have v := direction_pos i
    split
    next h =>
      rw [(singleton e k).mp h,sub_self,zero_pow (by decide : 2 ≠ 0)]
      exact mul_neg_of_neg_of_pos
        (mul_neg_of_pos_of_neg (by positivity) (by norm_num)) v
    next h =>
      have := square a b (mt (singleton e k).mpr h)
      positivity
  exact False.elim (basic _ k)

theorem power_zero (D : Disk m) (p : Particle m) :
    power (test 0 D) (point 0 p) = power (form (idx D)) (seed p.1) := by
  cases D <;> simp [test,point,power,idx,move]

theorem power_cont (D : Disk m) (p : Particle m) :
    Continuous (fun δ : ℝ => power (test δ D) (point δ p)) := by
  cases D <;> simp only [test,power,move,point] <;> fun_prop

theorem stable (D : Disk m) (p : Particle m) :
    ∀ᶠ δ : ℝ in 𝓝 0, 0 < δ →
      if blocks D p then power (test δ D) (point δ p) < 0
      else 0 < power (test δ D) (point δ p) := by
  by_cases l : contact (idx D) p.1
  · exact Eventually.of_forall fun _ k => incident l k
  have c := (power_cont D p).continuousAt (x:=0)
  by_cases v : full (idx D) p.1
  · have t : power (test 0 D) (point 0 p) < 0 := by rw [power_zero];exact (strict_out l).1 v
    exact (c.eventually_lt continuousAt_const t).mono fun _ h _ =>
      by rw [ite_eq_left (show blocks D p from Or.inl v)];exact h
  have t : 0 < power (test 0 D) (point 0 p) := by rw [power_zero];exact (strict_out l).2 v
  exact (continuousAt_const.eventually_lt c t).mono fun _ h _ =>
    by rw [ite_eq_right (show ¬blocks D p by simp [blocks,l,v])];exact h

theorem stable_side (D : Disk m) :
    ∀ᶠ δ : ℝ in 𝓝 0, if sign D then 0 < (test δ D).B else (test δ D).B < 0 := by
  have e : (test 0 D).B = ((data (idx D)).b:ℝ) := by cases D <;> simp [test,form,idx,move]
  have c : ContinuousAt (fun t => (test t D).B) 0 := by
    cases D <;> simp only [test,move] <;> fun_prop
  by_cases h : 0 < (data (idx D)).b
  · simp only [sign,side,h,decide_true,↓reduceIte]
    exact continuousAt_const.eventually_lt c (by rw [e];exact_mod_cast h)
  simp only [sign,side,decide_eq_false h,Bool.false_eq_true,↓reduceIte]
  exact c.eventually_lt continuousAt_const (by rw [e];exact_mod_cast
    (lt_of_le_of_ne (le_of_not_gt h) (circles _).2))

end
end EpsNets3D.Transversals.Cluster
