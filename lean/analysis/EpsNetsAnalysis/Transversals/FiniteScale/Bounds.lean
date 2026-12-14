module

public import EpsNetsAnalysis.Transversals.FiniteScale.Across

@[expose] public section

namespace EpsNets3D.Transversals.FiniteScale
noncomputable section
open scoped Classical
open Finset

open FiniteBallTables BridgeWitness

theorem near_info {P : Packet} {B : ContinuousBall3 ℝ} {l : List Rule} {n i : ℕ}
    (ht : tested P l false P.k = true) (h : nearTest P l n = true)
    (hi : i < n) (hg : P.clear B i) :
    ((P.group i).filter (seen B)).length = (P.touched B i).length ∧
    (P.touched B i).length < P.k := by
  have t := List.all_eq_true.mp h i (List.mem_range.mpr hi)
  rw [Bool.and_eq_true,decide_eq_true_eq] at t
  exact ⟨Packet.count t.1 hg,near_bound ht hg t.2⟩

theorem apart_info {P : Packet} {B : ContinuousBall3 ℝ} {U V : List Rule} {n i j : ℕ}
    (hu : tested P U true (P.cap+1) = true) (hr : reduced P U = true)
    (hv : tested P V true (P.cap+1) = true) (hs : reduced P V = true)
    (ht : farTest P U V n = true) (hi : i < n) (hj : j < n)
    (hne : i ≠ j) (hg : P.clear B i) (hh : 0 < (P.touched B j).length) :
    (P.touched B i).length ≤ P.cap ∧ P.touched B i ⊆ P.live := by
  obtain ⟨a,ha⟩ := List.length_pos_iff_exists_mem.mp hh
  have h := List.all_eq_true.mp (List.all_eq_true.mp ht i (List.mem_range.mpr hi))
    j (List.mem_range.mpr hj)
  rw [Bool.or_eq_true,decide_eq_true_eq] at h
  have h' := List.all_eq_true.mp (h.resolve_left hne) a (Packet.index ha)
  split at h'
  · exact small_far hu hr hg (List.all_eq_true.mp h') (Packet.mem ha)
  · exact small_far hv hs hg (List.all_eq_true.mp h') (Packet.mem ha)

theorem triple_blocked {P : Packet} {B : ContinuousBall3 ℝ} {n i j k : ℕ}
    (ht : triplets P n = true) (h₁ : 11 ∈ P.picked) (h₂ : 15 ∈ P.picked)
    (hij : i < j) (hjk : j < k) (hk : k < n) (hg : P.clear B j)
    (ha : P.touched B i ⊆ P.live) (hb : P.touched B j ⊆ P.live)
    (hc : P.touched B k ⊆ P.live)
    (hi : 0 < (P.touched B i).length) (hm : 0 < (P.touched B j).length)
    (hn : 0 < (P.touched B k).length) : False := by
  obtain ⟨a,ma⟩ := List.length_pos_iff_exists_mem.mp hi
  obtain ⟨b,mb⟩ := List.length_pos_iff_exists_mem.mp hm
  obtain ⟨c,mc⟩ := List.length_pos_iff_exists_mem.mp hn
  have xi := List.all_eq_true.mp ht i (List.mem_range.mpr (by omega))
  have xj := List.all_eq_true.mp xi j (List.mem_range.mpr (by omega))
  have xk := List.all_eq_true.mp xj k (List.mem_range.mpr hk)
  rw [Bool.or_eq_true,decide_eq_true_eq] at xk
  have xa := List.all_eq_true.mp (xk.resolve_left (not_not.mpr ⟨hij,hjk⟩)) a (ha ma)
  have xb := List.all_eq_true.mp xa b (hb mb)
  have xc := List.all_eq_true.mp xb c (hc mc)
  exact obstruct xc B (Packet.mem ma) (Packet.mem mb)
    (iff_of_true (Packet.mem mc) rfl) (hg _ h₁) (hg _ h₂)

theorem pairB {B : ContinuousBall3 ℝ} {i j : ℕ} (hi : i < 6) (hj : j < 6) (hne : i ≠ j)
    (hg : setB.clear B i) (hh : 0 < (setB.touched B j).length) :
    (setB.touched B i).length ≤ 3 ∧ setB.touched B i ⊆ setB.live :=
  apart_info tablesB.2.1 tablesB.2.2.1 tablesB.2.2.2.1 tablesB.2.2.2.2.1
    distantB hi hj hne hg hh

theorem pairA {B : ContinuousBall3 ℝ} {i j : ℕ} (hi : i < 3) (hj : j < 3) (hne : i ≠ j)
    (hg : setA.clear B i) (hh : 0 < (setA.touched B j).length) :
    (setA.touched B i).length ≤ 2 :=
  (apart_info tablesA.2.1 tablesA.2.2.1 tablesA.2.2.2.1 tablesA.2.2.2.2.1
    distantA hi hj hne hg hh).1

theorem tripleB {B : ContinuousBall3 ℝ} (hg : ∀ i < 6, setB.clear B i)
    {i j k : ℕ} (a : i < j) (b : j < k) (c : k < 6)
    (hi : 0 < (setB.touched B i).length) (hj : 0 < (setB.touched B j).length)
    (hk : 0 < (setB.touched B k).length) : False :=
  triple_blocked middle (by decide) (by decide) a b c (hg j (by omega))
    (pairB (by omega) (by omega) a.ne (hg i (by omega)) hj).2
    (pairB (by omega) c b.ne (hg j (by omega)) hk).2
    (pairB c (by omega) b.ne' (hg k c) hj).2 hi hj hk

theorem beside_extra {B : ContinuousBall3 ℝ} {i : ℕ} (hi : i < 6)
    (hg : setB.clear B i) (h : B.contains (embed extra)) :
    (setB.touched B i).length ≤ 3 :=
  (small_far tablesB.2.1 tablesB.2.2.1 hg
    (List.all_eq_true.mp (List.all_eq_true.mp remote i (List.mem_range.mpr hi))) h).1

end
end EpsNets3D.Transversals.FiniteScale
