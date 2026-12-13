module

public import EpsNetsAnalysis.Transversals.Nodes.Param

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

variable {n m k l b j i t d : ℕ} {A : Finset ℕ} {a r : ℝ} {s : ℕ → ℕ}

theorem below (h : 64 ≤ k) (g : 512*k ≤ n) (u : j ≤ stop n k) :
    sequence (depth k) (step k) j ≤ n := by
  have q := Nat.le_sqrt'.mp u
  have p := (Nat.le_div_iff_mul_le (by decide : 0 < 65536)).mp q
  have z := step_pos h
  have t : 0 < k := by omega
  have y : step k*j^2 ≤ (↑(n-depth k):ℝ) := by
    unfold step
    rw [div_mul_eq_mul_div,div_le_iff₀ (by positivity),mul_comm 65536]
    exact_mod_cast p
  have a := (Nat.floor_le (by positivity : 0 ≤ step k*j^2)).trans y
  have e : ⌊step k*j^2⌋₊ ≤ n-depth k := by exact_mod_cast a
  unfold sequence
  have b : depth k ≤ n := by unfold depth;omega
  omega

theorem lengths (h : 64 ≤ k) (g : 512*k ≤ n) :
    let t := (Icc (start k) (stop n k)).card
    n*k ≤ (1024*t)^2 ∧ (256*t)^2 ≤ n*k ∧ 2*t < n-k+1 := by
  let b := stop n k
  let m := start k
  let t := (Icc m b).card
  have s : b+1 ≤ t+m := by unfold t;rw [Nat.card_Icc];omega
  have u : 64*m ≤ 3*k := by unfold m start;omega
  have a : (256*b)^2 ≤ n*k := by
    have z := (Nat.le_div_iff_mul_le (by decide : 0 < 65536)).mp
      (Nat.sqrt_le' ((n-depth k)*k/65536))
    have w := Nat.mul_le_mul_right k (Nat.sub_le n (depth k))
    change b^2*65536 ≤ _ at z
    nlinarith only [z,w]
  have r : (n-depth k)*k < (b+1)^2*65536 := by
    exact (Nat.div_lt_iff_lt_mul (by decide : 0 < 65536)).mp (Nat.lt_succ_sqrt' _)
  have q : n*k < (t+m)^2*65536+k^2 := by
    have v : n ≤ (n-depth k)+k := by unfold depth;omega
    have p := Nat.mul_le_mul_right k v
    have y := Nat.pow_le_pow_left s 2
    nlinarith only [p,y,r]
  have l : n*k ≤ (1024*t)^2 := by
    have z : (t+m)^2 ≤ 2*t^2+2*m^2 := by nlinarith [Nat.pow_le_pow_left (show t ≤ t+m by omega) 2,show 2*t*m ≤ t^2+m^2 from by zify;nlinarith [sq_nonneg ((t:ℤ)-m)]]
    have y := Nat.pow_le_pow_left u 2
    have w := Nat.mul_le_mul_right k g
    nlinarith only [q,z,y,w,Nat.zero_le (t^2)]
  have j : t ≤ b := by
    have y : 0 < m := start_pos h
    unfold t;rw [Nat.card_Icc];omega
  have v := Nat.pow_le_pow_left (Nat.mul_le_mul_left 256 j) 2
  refine ⟨l,v.trans a,?_⟩
  have z : 256*t ≤ n := by
    by_contra! e
    nlinarith only [v,a,Nat.mul_self_lt_mul_self e,
      Nat.mul_le_mul_left n (show k ≤ n by omega)]
  show 2*t < _
  omega

end
end EpsNets3D.Transversals.Rank
