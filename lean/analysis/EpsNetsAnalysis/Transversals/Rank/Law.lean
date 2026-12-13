module

public import EpsNetsAnalysis.Transversals.Rank.Mean

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

structure Law (E : Exp I) : Prop where
  unit : E 1=1
  pos : ∀ {f : Act I}, (∀ S,0 ≤ f S) → 0 ≤ E f

def avg (A : Finset (Finset I)) : Exp I :=
  (A.card:ℝ)⁻¹ • evals A (fun _ => 1)

theorem avg_eval (A : Finset (Finset I)) (f : Act I) : avg A f=mean A f := by
  simp [avg,evals_apply,mean,div_eq_inv_mul]

theorem avg_law {A : Finset (Finset I)} (h : A.Nonempty) : Law (avg A) := by
  refine ⟨?_,fun {f} e => ?_⟩
  · rw [avg_eval];exact mean_eq h fun _ _ => rfl
  rw [avg_eval];exact mean_nonneg fun i _ => e i

theorem Law.basic (h : Law E) : State E t :=
  ⟨h.unit,fun {_} _ => h.pos (fun _ => sq_nonneg _)⟩

theorem Law.box (h : Law E) (i : I) :
    Local E t (bit i) ∧ Local E t (lit i) := by
  constructor <;> intro f d _ _ <;> apply h.pos <;> intro S <;>
    apply mul_nonneg _ (sq_nonneg _) <;> simp only [bit_apply,lit_apply] <;>
    split <;> norm_num

theorem Law.jensen (h : Law E) (f : Act I) : (E f)^2 ≤ E (f^2) := by
  have l : 0 ≤ E (f^2 - (2*E f) • f + (E f)^2 • (1:Act I)) := by
    apply h.pos
    intro S
    simp
    nlinarith [sq_nonneg (f S - E f)]
  rw [map_add,map_sub,map_smul,map_smul,smul_eq_mul,smul_eq_mul,h.unit] at l
  linarith

variable {A : Finset ℕ} {w : ℕ → ℝ} {F : ℕ → Exp I}

def mix (E : Exp I) (A : Finset ℕ) (F : ℕ → Exp I) (w : ℕ → ℝ) : Exp I :=
  (1+∑ i ∈ A,w i)⁻¹ • (E + ∑ i ∈ A,w i • F i)

theorem mix_apply (E : Exp I) (A : Finset ℕ) (F : ℕ → Exp I) (w : ℕ → ℝ) (f : Act I) :
    mix E A F w f = (E f + ∑ i ∈ A,w i * F i f)/(1+∑ i ∈ A,w i) := by
  simp [mix,LinearMap.sum_apply,div_eq_inv_mul,mul_add]

theorem mass_pos (p : ∀ i ∈ A,0 ≤ w i) : 0 < 1+∑ i ∈ A,w i :=
  add_pos_of_pos_of_nonneg zero_lt_one (sum_nonneg p)

theorem mix_law (h : Law E) (u : ∀ i ∈ A,Law (F i)) (p : ∀ i ∈ A,0 ≤ w i) :
    Law (mix E A F w) := by
  refine ⟨?_,fun {f} g => ?_⟩
  · rw [mix_apply,h.unit]
    have e : (∑ i ∈ A,w i*F i 1) = ∑ i ∈ A,w i :=
      sum_congr rfl fun i k => by rw [(u i k).unit,mul_one]
    rw [e,div_self (mass_pos p).ne']
  rw [mix_apply]
  exact div_nonneg (add_nonneg (h.pos g)
    (sum_nonneg fun i k => mul_nonneg (p i k) ((u i k).pos g))) (mass_pos p).le

variable [Fintype I] {R : I → J → Prop}

theorem Law.relax (p : Law E) (u : ∀ j,Local E t (demand (req R j)))
    (l : ∀ j,2*t < (req R j).card) (c : Bool) : Relax R t c E :=
  ⟨p.basic,u,p.box,fun _ j => by intro f d _ g;have := l j;omega⟩

end
end EpsNets3D.Transversals.Rank
