module

public import EpsNetsAnalysis.Transversals.Proof19.CapValues
public import Mathlib.Combinatorics.Additive.Corner.Roth

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Affine
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Guard
variable {m d : ℕ} {p : ℝ}

theorem free {A : Finset (Site m)} (h : Cover through A) :
    ThreeAPFree (↑(univ \ A) : Set (Site m)) := by
  intro x a y b z c e
  by_contra t
  obtain ⟨i,u,v⟩ := h ⟨{x,y,z},x,y,z,t,e,rfl⟩
  change i ∈ ({x,y,z} : Finset _) at v
  simp only [mem_insert,mem_singleton] at v
  rcases v with rfl|rfl|rfl
  · exact (mem_sdiff.mp a).2 u
  · exact (mem_sdiff.mp b).2 u
  exact (mem_sdiff.mp c).2 u

def integral (m : ℕ) := opt (through (m:=m))

theorem dense {ε : ℝ} (e : 0 < ε) (n : cornersTheoremBound ε ≤ 3^m) :
    (1-ε)*(3:ℝ)^m < integral m := by
  obtain ⟨A,h,k⟩ := (feasible m).attains
  have z := (feasible m).cap
  have p : (↑(univ \ A).card:ℝ) < ε*Fintype.card (Site m) :=
    lt_of_not_ge (fun a => roth_3ap_theorem ε e (by rwa [size]) _ a (free h))
  rw [card_sdiff_of_subset (subset_univ _),card_univ,k,Nat.cast_sub z,size,
    Nat.cast_pow,Nat.cast_ofNat] at p
  unfold integral
  linarith

theorem all_limit : Tendsto (fun m => (integral m:ℝ)/3^m) atTop (𝓝 1) := by
  apply tendsto_order.mpr
  constructor
  · intro x h
    have v := tendsto_pow_atTop_atTop_of_one_lt (by decide : 1 < (3:ℕ))
    filter_upwards [v.eventually (eventually_ge_atTop (cornersTheoremBound (1-x)))] with m u
    rw [lt_div_iff₀ (by positivity)]
    simpa using dense (by linarith : 0 < 1-x) u
  intro x h
  filter_upwards with m
  have b := (feasible m).cap
  rw [size] at b
  have c : (integral m:ℝ) ≤ 3^m := by unfold integral;exact_mod_cast b
  exact lt_of_le_of_lt (div_le_one_of_le₀ c (by positivity)) h

end
end EpsNets3D.Transversals.Hard.Affine
