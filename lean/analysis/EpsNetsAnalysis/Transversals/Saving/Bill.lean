module

public import EpsNetsAnalysis.Transversals.Saving.Controls
public import EpsNetsAnalysis.Transversals.Saving.Interior

@[expose] public section

namespace EpsNets3D.Transversals.Saving
noncomputable section
open scoped Classical
open Finset

open Real Filter PowerSlice
variable {z L N b n : ℕ} {A C w : ℝ}


variable {s d i j : ℕ} {F G : ℕ → ℕ → ℝ} {k : ℝ}
open CurveOrder

theorem wing (d n : ℕ) (u : 0 < b) (p : 0 < w) :
    Bound (length n) 3 (fun z L => Fan.wingFee (scale z L) d b n z w (price z L)) := by
  have a : 0 < w*5 := by positivity
  have g : 0 < (b:ℝ)*b := by positivity
  exact (outer d _ a).add ((front d n a).add
    (((slices d n (show 0 < w*5*((b:ℝ)*b) by positivity)
      (Vander.margin b n)).scale g).extra))

theorem bill (d n : ℕ) (u : 0 < b) :
    Bound (length n) 3 (fun z L => Turns.bill (scale z L) d b n z (price z L)) := by
  have p := zero_lt_one.trans_le (Turns.tiles_one b)
  have a : 0 < Turns.tiles b*3 := by positivity
  have q := wing d n u a
  exact ((outer d _ p).add ((outer d _ a).add (q.add q))).scale (by norm_num : (0:ℝ) < 4)

theorem numeric {v m : ℝ} (e : Size z L) (q : 0 < A) (p : 0 < w)
    (h : (L:ℝ) ≤ A*log N) (f : Multi.powerFee N ≤ 2*(z:ℝ)) (r : 0 < Multi.powerFee N)
    (a : v ≤ w*((L:ℝ)^2*(z:ℝ)^3)) (t : (z:ℝ)^4*m ≤ 2*(v*N)) :
    m ≤ 4*w*A^2*N*log N^2/Multi.powerFee N := by
  have j := e.nz
  have g := mul_le_mul_of_nonneg_right (pow_le_pow_left₀ e.pos.le h 2)
    (show 0 ≤ (z:ℝ)^3 by positivity)
  have b := a.trans (mul_le_mul_of_nonneg_left g p.le)
  have y : (z:ℝ)*m ≤ 2*w*A^2*N*log N^2 := by
    apply le_of_mul_le_mul_left _ (pow_pos j 3)
    linarith only [t,mul_le_mul_of_nonneg_right b (Nat.cast_nonneg (α:=ℝ) N)]
  rw [le_div_iff₀ r]
  rcases le_total 0 m with l|l
  · linarith only [y,mul_le_mul_of_nonneg_left f l]
  exact (mul_nonpos_of_nonpos_of_nonneg l r.le).trans (by positivity)

/-- 两轴分别衡量，若所有坐标相同则条件自动满足。 -/
def Spread {I : Type} (U : Finset I) (V : I → ℝ) (X : ℝ) :=
  ∀ p ∈ U,∀ q ∈ U,∀ r ∈ U,∀ s ∈ U,V q < V p → V s < V r →
    log (V p-V q)-log (V r-V s) ≤ X

theorem Spread.lift {I : Type} {U : Finset I} {V : I → ℝ} (a : Spread U V w)
    (h : w < (2:ℝ)^L) : Vander.Spread U V L :=
  fun p x q y r t s u d g => (a p x q y r t s u d g).trans_lt h

/-- 同一系数适用于所有标号、查询集、有限样本和实坐标映射。 -/
def Integrated (b : ℕ) (C w : ℝ) (N : ℕ) :=
  ∀ {I J : Type} (U : Finset I) (V Y : I → ℝ) (R : J → I → Prop),
    U.card=N → Spread U V ((N:ℝ)^C) → Spread U Y ((N:ℝ)^C) →
    Turns.Represents R V Y b →
    (∑ r ∈ Icc 1 N,(smallestStrongNet R ((r:ℝ)/N) U:ℝ)) ≤
      w*N*log N^2/Multi.powerFee N

theorem integral (b : ℕ) (C : ℝ) : ∃ w : ℝ,0 < w ∧ ∀ᶠ N : ℕ in atTop,Integrated b C w N := by
  have u : 0 < b+1 := Nat.succ_pos _
  obtain ⟨n,t⟩ := Vander.thicken (b+1)
  obtain ⟨w,p,g⟩ := bill (Turns.dimension (b+1)) n u
  have m := width_one C
  have r : 0 < width C+1 := by linarith
  refine ⟨4*w*(width C+1)^2,by positivity,?_⟩
  filter_upwards [sizes m,controls u t C,eventually_gt_atTop 0,
    power_grows.eventually (eventually_gt_atTop 0)] with N h f j k
  intro I J U V Y R a x y e
  have d : Turns.Represents R V Y (b+1) := by
    intro i
    obtain ⟨P,Q,l,v,q⟩ := e i
    exact ⟨P,Q,l.trans (Nat.le_succ _),v.trans (Nat.le_succ _),q⟩
  exact numeric h.1 r p h.2.2.1 h.2.2.2 k (g _ _ h.1 f.2.2)
    (Turns.integral f.1 j a (x.lift f.2.1) (y.lift f.2.1) d)

end
end EpsNets3D.Transversals.Saving
