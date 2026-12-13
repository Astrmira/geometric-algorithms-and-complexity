module

public import EpsNetsAnalysis.Transversals.Parity.Invariant

@[expose] public section

namespace EpsNets3D.Transversals.Parity
noncomputable section
open scoped Classical
open Finset

variable {I E : Type} {H : Hyper I E} {s R : ℕ} {A B J : Finset I} {F G : Finset E}

def threshold (s : ℕ) (ε : ℝ) : ℕ := ⌈Real.sqrt (2*s/ε)⌉₊
def rounds (s : ℕ) (ε : ℝ) : ℕ := ⌊Real.sqrt (ε*s/2)/4⌋₊

theorem parameters {ε : ℝ} (ep : 0 < ε) (eq : ε ≤ 1/4) (big : 64/ε ≤ s)
    (x : Expands H s) :
    Setup H s (rounds s ε) (threshold s ε) true ∧
    radius s (threshold s ε) (rounds s ε) < ε/4 := by
  let y := Real.sqrt (2*s/ε)
  let u := Real.sqrt (ε*s/2)
  let T := threshold s ε
  let R := rounds s ε
  have mass := (div_le_iff₀ ep).mp big
  have sl : 256 ≤ (s:ℝ) := by nlinarith [Nat.cast_nonneg (α := ℝ) s]
  have sl' : 256 ≤ s := by exact_mod_cast sl
  have sp : (0:ℝ) < s := by linarith
  have yn : 0 ≤ y := Real.sqrt_nonneg _
  have yn2 : y^2 * ε = 2*(s:ℝ) := by
    unfold y
    rw [Real.sq_sqrt (by positivity),div_mul_cancel₀ _ ep.ne']
  have y5 : 5 ≤ y := by
    have q : y^2*ε ≤ y^2*(1/4) := mul_le_mul_of_nonneg_left eq (sq_nonneg _)
    nlinarith
  have ueq : u^2 = ε*s/2 := Real.sq_sqrt (by positivity)
  have tn : y ≤ T := Nat.le_ceil _
  have ts : (T:ℝ) < y+1 := Nat.ceil_lt_add_one yn
  have t5 : 5 ≤ T := by exact_mod_cast y5.trans tn
  have r1 : (R:ℝ) ≤ ε*y/8 := by
    have a : (R:ℝ) ≤ u/4 := Nat.floor_le (by positivity)
    have b : (u/4)^2 = (ε*y/8)^2 := by
      have v := congrArg (fun t : ℝ => t*ε) yn2
      linarith only [v,ueq]
    exact a.trans (le_of_sq_le_sq b.le (by positivity))
  have lim : 2*((R:ℝ)*(T+4)) ≤ s := by
    have h : (R:ℝ)*(T+4) ≤ (ε*y/8)*(2*y) :=
      mul_le_mul r1 (by linarith) (by positivity) (by positivity)
    nlinarith
  have lim' : 2*(R*(T+4)) ≤ s := by exact_mod_cast lim
  have mul : 5*R+R*(T-1) = R*(T+4) := by
    conv_rhs => rw [show T+4 = 5+(T-1) by omega,mul_add,mul_comm R 5]
  rw [← mul] at lim'
  have u1 : 2/(s:ℝ) ≤ ε/32 := (div_le_iff₀ sp).mpr (by linarith)
  have u2 : (R:ℝ)/T ≤ ε/8 := (div_le_iff₀ (by positivity : (0:ℝ) < T)).mpr
    (r1.trans (by nlinarith))
  refine ⟨⟨x,by omega,show 0 < T by omega,show 10*R ≤ s by omega,fun _ => by omega,
      fun _ => lim'⟩,?_⟩
  change 2/(s:ℝ) + (R:ℝ)/T < ε/4
  linarith

/-- 附录 A 的分裂闭包定理。保留所有奇依赖割与两个变量组上的全部整数分裂。 -/
theorem split_box [Fintype I] [Fintype E] (b : E → Bit)
    {ε : ℝ} (ep : 0 < ε) (eq : ε ≤ 1/4) (big : 64/ε ≤ s) (x : Expands H s) :
    let a := radius s (threshold s ε) (rounds s ε)
    a < ε/4 ∧ ∀ z : E → ℝ, (∀ e, a ≤ z e ∧ z e ≤ 1-a) →
      ((fun _ => (1:ℝ)/2),z) ∈ SC (base H b true) (rounds s ε) := by
  obtain ⟨q,gap⟩ := parameters ep eq big x
  exact ⟨gap,fun _ h => rank_start q b h rfl⟩

end
end EpsNets3D.Transversals.Parity
