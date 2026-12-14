module

public import EpsNetsAnalysis.Transversals.Multi.Powers

@[expose] public section

namespace EpsNets3D.Transversals.Multi
noncomputable section
open scoped Classical
open Finset

open Real
variable {Ω : Type} [Nonempty Ω] {N k r n : ℕ} {η q : ℝ} {I G : Finset ℕ} {A : Finset Ω} {f : Ω → ℕ → ℕ}

open Filter Topology
variable {a b C δ : ℝ}


open Precision

def powerFee (N : ℕ) := (log (log N))^((1:ℝ)/64)

def LimitCost (C : ℝ) (N : ℕ) (f : Ω → ℕ → ℕ) :=
  ∀ x,(∑ r ∈ Icc 1 N,(f x r:ℝ)) ≤ C*N*log N^2/powerFee N

def Consequences (a b η c : ℝ) (N : ℕ) (f : Ω → ℕ → ℕ) :=
  c*powerFee N ≤ (needed (window a b N) f η:ℝ) ∧
  needed (window a b N) f η ≤ 1+⌊log N/log (1/η)⌋₊ ∧
  ∀ (A : Finset Ω) (G : Finset ℕ), G ⊆ window a b N → Succeeds f η A G →
    mass G / mass (window a b N) ≤ A.card/(c*powerFee N)

theorem conclude (h : Separation N a b δ C (powerFee N) f) (d : 0 < δ)
    (u : 0 < C) (l : 0 < η) (v : η < 1) :
    Consequences a b η (factor a b δ C η) N f := by
  have w : 0 < powerFee N := rpow_pos_of_pos (by linarith [h.reg.twice]) _
  obtain ⟨x,y⟩ := h.number d u w l v
  exact ⟨x,y,fun _ _ => h.cover d u w l⟩

abbrev planar (C : ℝ) (N : ℕ) :=
  tau (N:=N) (D:=ShortPair (bitsAt C N)) Oval.test

abbrev spatial (C : ℝ) (N : ℕ) :=
  tau (N:=N) (D:=onParabola (bitsAt C N)) ContinuousBall3.contains

def PerLevel (a b δ : ℝ) (N : ℕ) (f : Ω → ℕ → ℕ) :=
  ∀ r ∈ window a b N,δ*N*log N*(1/(r:ℝ)) ≤ peak f r

theorem polynomial (l : 0 < a) (g : a < b) (h : b < 1) (c : 0 < C) :
    ∀ᶠ N : ℕ in atTop,
      PerLevel a b (gain b C/1024) N (planar C N) ∧
      PerLevel a b (gain b C/1024) N (spatial C N) := by
  filter_upwards [regular l g h,budget c] with N y z
  exact ⟨fun _ m => (peaks y m z.1 z.2).1,fun _ m => (peaks y m z.1 z.2).2⟩

/-- 此归约保留真实椭圆与球的所有查询参数。单样本总成本估计在 Saving.costs 中给出。 -/
theorem precision_of_cost (l : 0 < a) (g : a < b) (h : b < 1) (c : 0 < C)
    (e : 0 < η) (v : η < 1) {B : ℝ} (u : 0 < B)
    (cost : ∀ᶠ N : ℕ in atTop, LimitCost B N (planar C N) ∧ LimitCost B N (spatial C N)) :
    ∃ z : ℝ,0 < z ∧ ∀ᶠ N : ℕ in atTop,
      Consequences a b η z N (planar C N) ∧ Consequences a b η z N (spatial C N) := by
  have d := div_pos (gain_pos h c) (by norm_num : (0:ℝ)<1024)
  refine ⟨_,factor_pos g d u e,?_⟩
  filter_upwards [regular l g h,budget c,polynomial l g h c,cost] with N y x p m
  obtain ⟨α,β⟩ := bits_nonempty y.pos x.1
  have z : ∀ r ∈ window a b N,0 < r := fun _ j => (y.range j).1
  exact ⟨conclude ⟨y,sites _ _ y.pos z,p.1,m.1⟩ d u e v,
    conclude ⟨y,sites _ _ y.pos z,p.2,m.2⟩ d u e v⟩

end
end EpsNets3D.Transversals.Multi
