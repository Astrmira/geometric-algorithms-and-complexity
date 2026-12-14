module

public import EpsNetsAnalysis.Transversals.Multi.Harmonic

@[expose] public section

namespace EpsNets3D.Transversals.Multi
noncomputable section
open scoped Classical
open Finset

open Real
variable {Ω : Type} [Nonempty Ω] {N k r n : ℕ} {η q : ℝ} {I G : Finset ℕ} {A : Finset Ω} {f : Ω → ℕ → ℕ}

open Filter Topology
variable {a b C δ : ℝ}


structure Regular (a b : ℝ) (N : ℕ) : Prop where
  pos : 0 < N
  large : 1 ≤ log N
  twice : 1 ≤ log (log N)
  low : 0 < a
  gap : a < b
  high : b < 1
  left : log N ≤ (N:ℝ)^a
  right : log 4 ≤ (1-b)*log N
  size : (b-a)/2*log N ≤ mass (window a b N)

theorem regular (l : 0 < a) (g : a < b) (h : b < 1) :
    ∀ᶠ N : ℕ in atTop, Regular a b N := by
  filter_upwards [eventually_gt_atTop 0,Switch.large_log.eventually (eventually_ge_atTop 1),
    (tendsto_log_atTop.comp Switch.large_log).eventually (eventually_ge_atTop 1),
    Switch.overhead 0 l,Switch.large_log.eventually (eventually_ge_atTop (log 4/(1-b))),
    mass_eventually l g] with N p m t s v u
  change 1 ≤ log (log N) at t
  refine ⟨p,m,t,l,g,h,?_,?_,u⟩
  · rw [←log_le_log_iff (by linarith) (by positivity),log_rpow (by positivity)]
    linarith
  rw [mul_comm]
  exact (div_le_iff₀ (by linarith : 0 < 1-b)).mp v

theorem Regular.range (h : Regular a b N) (m : r ∈ window a b N) :
    0 < r ∧ r ≤ N ∧ log N ≤ r ∧ (1-b)*log N ≤ log ((N:ℝ)/r) ∧ 4 ≤ (N:ℝ)/r := by
  obtain ⟨l,u⟩ := mem_Icc.mp m
  have n := h.pos
  have d := h.left.trans ((Nat.le_ceil _).trans (Nat.cast_le.mpr l))
  have p : (0:ℝ) < r := by linarith [h.large]
  have q := log_le_log p ((Nat.cast_le.mpr u).trans (Nat.floor_le (by positivity)))
  rw [log_rpow (by positivity)] at q
  have e : (1-b)*log N ≤ log ((N:ℝ)/r) := by
    rw [log_div (by positivity) p.ne']
    linarith
  have j := (log_le_log_iff (by norm_num : (0:ℝ) < 4) (by positivity)).mp (h.right.trans e)
  have y : (1:ℝ) ≤ N/(r:ℝ) := by linarith
  exact ⟨Nat.cast_pos.mp p,Nat.cast_le.mp ((one_le_div p).mp y),d,e,j⟩

theorem Regular.sub (h : Regular a b N) : window a b N ⊆ Icc 1 N :=
  fun _ m => mem_Icc.mpr ⟨(h.range m).1,(h.range m).2.1⟩

theorem Regular.weight (h : Regular a b N) (m : r ∈ window a b N) (d : δ ≤ 1-b)
    {x : ℝ} (v : δ*log N ≤ x) :
    δ*N*log N*(1/(r:ℝ)) ≤ min (N:ℝ) (N/(r:ℝ)*(1+x)) := by
  obtain ⟨p,_,y,_,_⟩ := h.range m
  have n := h.pos
  have e : δ*log N ≤ r :=
    (mul_le_of_le_one_left (by linarith [h.large]) (by linarith [h.low,h.gap])).trans y
  rw [show δ*N*log N*(1/(r:ℝ)) = N/(r:ℝ)*(δ*log N) by ring]
  refine le_min ?_ (mul_le_mul_of_nonneg_left (by linarith) (by positivity))
  exact (mul_le_mul_of_nonneg_left e (by positivity : 0 ≤ (N:ℝ)/r)).trans_eq
    (div_mul_cancel₀ _ (by positivity))

end
end EpsNets3D.Transversals.Multi
