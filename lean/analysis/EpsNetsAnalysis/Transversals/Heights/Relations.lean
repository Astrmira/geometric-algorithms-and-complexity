module

public import EpsNetsAnalysis.Transversals.Depth.Dependence
public import Mathlib.Data.Fintype.Prod
public import Mathlib.Tactic.Push

@[expose] public section

namespace EpsNets3D.Transversals.Heights
noncomputable section
open scoped Classical
open Finset

abbrev Row := Bool × Fin 3

def Rare (S : Row → Prop) : Prop :=
  ∀ b i j, S (b,i) → S (b,j) → i = j

def Signs (S : Row → Prop) (z : Row → ℝ) : Prop :=
  ∀ i, (S i → 0 < z i) ∧ (¬ S i → z i < 0)

def Thin (w : Row → ℝ) (b : Bool) : Prop :=
  ∀ i j, 0 < w (b,i) → 0 < w (b,j) → i = j

theorem minority (w : Row → ℝ) (b : Bool) : Thin w b ∨ Thin (-w) b := by
  by_contra! e
  have f := e.1
  have g := e.2
  unfold Thin at f g
  push Not at f g
  obtain ⟨i,j,a,c,k⟩ := f
  obtain ⟨x,y,r,s,t⟩ := g
  have m : i ≠ x := fun h => by subst x; exact (neg_pos.mp r).not_ge a.le
  have n : i ≠ y := fun h => by subst y; exact (neg_pos.mp s).not_ge a.le
  have u : j ≠ x := fun h => by subst x; exact (neg_pos.mp r).not_ge c.le
  have v : j ≠ y := fun h => by subst y; exact (neg_pos.mp s).not_ge c.le
  omega

variable {E : Type} [AddCommGroup E] [Module ℝ E] {v : Row → E} {w : Row → ℝ}

def Rich (v : Row → E) : Prop :=
  ∀ S, Rare S → ∃ f : E →ₗ[ℝ] ℝ, Signs S (fun i => f (v i))

def Rel (v : Row → E) (w : Row → ℝ) : Prop :=
  ∑ i, w i • v i = 0

theorem obstruction (h : Rich v) (r : Rel v w) (n : w ≠ 0)
    (a : Thin w false) (b : Thin w true) : False := by
  obtain ⟨f,hf⟩ := h (fun i => 0 < w i) (by intro t;cases t;exact a;exact b)
  have z : ∑ i, w i * f (v i) = 0 := by
    simpa only [map_sum,map_smul,smul_eq_mul,map_zero] using congrArg f r
  have p (i) (g : w i ≠ 0) : 0 < w i * f (v i) := by
    rcases lt_or_gt_of_ne g with l|l
    · exact mul_pos_of_neg_of_neg l ((hf i).2 (not_lt.mpr l.le))
    · exact mul_pos l ((hf i).1 l)
  obtain ⟨i,j⟩ : ∃ i, w i ≠ 0 := not_forall.mp (fun u => n (funext u))
  apply z.not_gt
  refine sum_pos' (fun m _ => ?_) ⟨i,mem_univ _,p _ j⟩
  by_cases o : w m = 0
  · simp [o]
  exact (p _ o).le

-- 第一侧有一个零系数时，余下两个必须严格同号。
theorem same_sign (h : Rich v) (r : Rel v w) (n : w ≠ 0)
    (i j k : Fin 3) (ij : i ≠ j) (ik : i ≠ k) (jk : j ≠ k) (e : w (false,i) = 0) :
    0 < w (false,j) * w (false,k) := by
  by_contra! d
  have a (f : Row → ℝ) (t : f (false,i) = 0)
      (c : f (false,j) * f (false,k) ≤ 0) : Thin f false := by
    intro l m x y
    have li : l ≠ i := fun s => by subst l; exact t.not_gt x
    have mi : m ≠ i := fun s => by subst m; exact t.not_gt y
    by_contra ne
    have g : (l = j ∧ m = k) ∨ (l = k ∧ m = j) := by omega
    rcases g with ⟨rfl,rfl⟩|⟨rfl,rfl⟩
    · exact c.not_gt (mul_pos x y)
    · exact c.not_gt (mul_pos y x)
  rcases minority w true with z|z
  · exact obstruction h r n (a w e d) z
  exact obstruction h (w:=-w) (by simp [Rel,neg_smul,sum_neg_distrib,show ∑ i, w i • v i = 0 from r])
    (neg_ne_zero.mpr n) (a _ (by simp [e]) (by simpa)) z

end
end EpsNets3D.Transversals.Heights
