module

public import EpsNetsAnalysis.Transversals.Remaining.SwapCount

@[expose] public section
namespace EpsNets3D.Transversals.CheckRows
open Finset
open scoped Classical
noncomputable section

abbrev Table (I : Type) := Fin 72 → Perm I
variable {I : Type} [Fintype I] {t : ℕ}

theorem choose_small (t : ℕ) : (50*t).choose t ≤ (2^8)^t := by
  have a := single_le_sum (s:=range (50*t+1))
    (f:=fun k => (1:ℕ)^k * 49^(50*t-k) * ((50*t).choose k))
    (fun _ _ => Nat.zero_le _) (mem_range.mpr (by omega : t < 50*t+1))
  simp only [one_pow,one_mul] at a
  have e : ∑ k ∈ range (50*t+1), 49^(50*t-k)*((50*t).choose k) = 50^(50*t) := by
    simpa using (add_pow (1:ℕ) 49 (50*t)).symm
  rw [e,show 50*t-t = 49*t by omega,pow_mul,pow_mul] at a
  apply Nat.le_of_mul_le_mul_left _ (show 0 < (49^49:ℕ)^t by positivity)
  rw [← mul_pow]
  exact a.trans (Nat.pow_le_pow_left (by decide) _)

def misses (U W : Finset I) : Finset (Table I) :=
  univ.image (fun p : Fin 72 → allowed U W => fun k => (p k).val)

theorem all_miss (U W : Finset I) (F : Table I) (z : ∀ k, ∀ x ∈ U, F k x ∈ W) :
    F ∈ misses U W := by
  exact mem_image.mpr ⟨fun k => ⟨_,(in_allowed _ _ _).mpr (z k)⟩,mem_univ _,rfl⟩

theorem miss_estimate (n : Fintype.card I = 50*t) (ht : 0 < t)
    (U W : Finset I) (u : U.card = t) (w : W.card = 26*t) :
    (misses U W).card * (49^72)^t ≤ Fintype.card (Table I) * (26^72)^t := by
  have m : (misses U W).card ≤ (allowed U W).card ^ 72 := by
    apply card_image_le.trans
    rw [card_univ,Fintype.card_fun,Fintype.card_coe,Fintype.card_fin]
  have a := avoid_count n ht U W u.le w.le
  rw [u] at a
  apply (Nat.mul_le_mul_right _ m).trans
  rw [show Fintype.card (Table I) = (Fintype.card (Perm I))^72 by
    rw [Fintype.card_fun,Fintype.card_fin]]
  rw [← pow_mul,← pow_mul,Nat.mul_comm 72 t,pow_mul,pow_mul,← mul_pow,← mul_pow]
  exact Nat.pow_le_pow_left a _

def events (I : Type) [Fintype I] (t : ℕ) :=
  (univ : Finset I).powersetCard t ×ˢ (univ : Finset I).powersetCard (26*t)

def bad (I : Type) [Fintype I] (t : ℕ) : Finset (Table I) :=
  (events I t).biUnion fun z => misses z.1 z.2

theorem event_count (n : Fintype.card I = 50*t) : (events I t).card ≤ (2^58)^t := by
  have a : (univ : Finset I).powersetCard (26*t) ⊆ univ.powerset :=
    fun _ m => mem_powerset.mpr (mem_powersetCard.mp m).1
  rw [events,card_product,card_powersetCard,card_univ,n]
  refine (Nat.mul_le_mul (choose_small _) (card_le_card a)).trans ?_
  rw [card_powerset,card_univ,n,← pow_mul,← pow_mul,← pow_add]
  exact le_of_eq (congrArg (fun h => 2^h) (by omega : 8*t+50*t=58*t))

theorem minority (n : Fintype.card I = 50*t) (ht : 0 < t) :
    2*(bad I t).card < Fintype.card (Table I) := by
  let m := Fintype.card (Table I)
  have mp : 0 < m := Fintype.card_pos
  have b : (bad I t).card * (49^72)^t ≤ (events I t).card * (m * (26^72)^t) := by
    apply (Nat.mul_le_mul_right _ card_biUnion_le).trans
    rw [sum_mul,← smul_eq_mul,← sum_const]
    apply sum_le_sum
    intro z h
    obtain ⟨u,w⟩ := mem_product.mp h
    exact miss_estimate n ht _ _ (mem_powersetCard.mp u).2 (mem_powersetCard.mp w).2
  apply Nat.lt_of_mul_lt_mul_right (a:= (49^72)^t)
  rw [mul_assoc]
  calc
    _ ≤ 2*((2^58)^t*(m*(26^72)^t)) := Nat.mul_le_mul_left _ (b.trans
      (Nat.mul_le_mul_right _ (event_count n)))
    _ ≤ 2^t*((2^58)^t*(m*(26^72)^t)) :=
      Nat.mul_le_mul_right _ (by simpa using Nat.pow_le_pow_right (by decide : 0 < 2) ht)
    _ = m * (2*2^58*26^72)^t := by rw [mul_pow,mul_pow]; ring
    _ < _ := Nat.mul_lt_mul_of_pos_left
      (Nat.pow_lt_pow_left (by decide : 2*2^58*26^72 < 49^72) ht.ne') mp

end
end EpsNets3D.Transversals.CheckRows
