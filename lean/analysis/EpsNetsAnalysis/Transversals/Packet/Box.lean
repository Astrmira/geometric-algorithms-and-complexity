module

public import EpsNetsAnalysis.Transversals.Packet.Lens

@[expose] public section

namespace EpsNets3D.Transversals.Packet
noncomputable section
open scoped Classical
open Finset

open Real Prob Switch Switch.Mark

variable {A B X L M Ω Ψ : Type} {k l m n : ℕ} {a b q η δ ξ : ℝ}


open Filter Topology

def reliable (E : Lens) (x y μ : ℝ) (p : Prop) :=
  ∀ u v : ℝ, |u-x| ≤ μ → |v-y| ≤ μ → μ ≤ signed p (E.eval u v)

def Lens.short (E : Lens) (R : ℝ) :=
  |E.a| ≤ R ∧ |E.b| ≤ R ∧ |E.c| ≤ R ∧ |E.d| ≤ R

def Lens.localizes (E : Lens) (R : ℝ) :=
  ∀ x y, R/2 ≤ |x| ∨ R/2 ≤ |y| → E.eval x y ≤ -1

variable {E : Lens} {x y μ R : ℝ} {p : Prop}

theorem stable (h : fits E x y p) :
    ∀ᶠ ε in 𝓝[>] (0:ℝ), reliable E x y ε p := by
  have c : Continuous (fun z : ℝ × ℝ => signed p (E.eval z.1 z.2)) := by
    by_cases e : p <;> simp only [signed,e,↓reduceIte,Lens.eval] <;> fun_prop
  have u := (c.continuousAt (x:=(x,y))).eventually (lt_mem_nhds (half_lt_self h))
  obtain ⟨r,q,e⟩ := Metric.eventually_nhds_iff.mp u
  filter_upwards [mem_nhdsWithin_of_mem_nhds (gt_mem_nhds q),
    mem_nhdsWithin_of_mem_nhds (gt_mem_nhds (half_pos h))] with ε a b
  intro u v l m
  apply le_trans (le_of_lt b)
  exact (e (y:=(u,v)) (by simpa [Prod.dist_eq,Real.dist_eq] using And.intro (lt_of_le_of_lt l a) (lt_of_le_of_lt m a))).le

theorem away (x y : ℝ) (p : x ≠ y) : ∀ᶠ ε in 𝓝[>] (0:ℝ), 2*ε ≤ |x-y| := by
  filter_upwards [mem_nhdsWithin_of_mem_nhds (gt_mem_nhds (half_pos (abs_pos.mpr
    (sub_ne_zero.mpr p))))] with ε q
  change ε < |x-y|/2 at q
  linarith

theorem box (E : Lens) (a : 0 < E.a) (c : 0 < E.c) :
    ∀ᶠ R in atTop, E.short R ∧ E.localizes R := by
  filter_upwards [eventually_ge_atTop |E.a|,eventually_ge_atTop |E.b|,
    eventually_ge_atTop |E.c|,eventually_ge_atTop |E.d|,
    eventually_ge_atTop (2*((2+|E.b|)/E.a)),eventually_ge_atTop (2*((2+|E.d|)/E.c))]
    with R h i j k v w
  refine ⟨⟨h,i,j,k⟩,?_⟩
  have s (a b x : ℝ) (p : 0 < a) (q : 2*((2+|b|)/a) ≤ R) (g : R/2 ≤ |x|) :
      4 ≤ (a*x+b)^2 := by
    have l : 2+|b| ≤ |x| * a := (div_le_iff₀ p).mp (by linarith)
    have u := abs_sub (a*x+b) b
    rw [add_sub_cancel_right,abs_mul,abs_of_pos p] at u
    nlinarith only [show 2 ≤ |a*x+b| by linarith,sq_abs (a*x+b)]
  rintro x y (f|f) <;> unfold Lens.eval
  · linarith only [s _ _ _ a v f,sq_nonneg (E.c*y+E.d)]
  linarith only [s _ _ _ c w f,sq_nonneg (E.a*x+E.b)]

variable [Fintype Ω]

structure Letters (D : Roll A A Ω) where
  X : A → ℝ
  Y : A → ℝ
  E : Ω → A → Lens
  μ : ℝ
  R : ℝ
  Q : ℝ
  positive : 0 < μ
  small : μ ≤ 1
  scale : 4 ≤ R
  wide : 4*R ≤ Q*μ
  radix : 4 ≤ Q
  height : ∀ x, |X x| ≤ R/4
  level : ∀ x, |Y x| ≤ R/4
  sepX : ∀ x y, x ≠ y → 2*μ ≤ |X x-X y|
  sepY : ∀ x y, x ≠ y → 2*μ ≤ |Y x-Y y|
  short : ∀ z i, (E z i).short R
  localizes : ∀ z i, (E z i).localizes R
  correct : ∀ z x y i, reliable (E z i) (X x) (Y y) μ (i ∈ (D.sheet z).hit x y)

end
end EpsNets3D.Transversals.Packet
