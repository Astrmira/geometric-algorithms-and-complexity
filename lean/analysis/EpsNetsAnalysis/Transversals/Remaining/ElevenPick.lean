module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenMask

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} {f : ℕ → I} {A B C i j m k n : ℕ}

theorem pick_lt (h : A < bit n) (b : A.testBit i = true) : i < n := by
  by_contra! hi
  change A < (1 <<< n) at h
  rw [Nat.shiftLeft_eq,one_mul] at h
  have t : A < 2^i := lt_of_lt_of_le h (Nat.pow_le_pow_right (by decide) hi)
  simp [Nat.testBit_lt_two_pow t] at b

theorem pick_bd (f : ∀ i, A.testBit i = true → i < n) : A < bit n := by
  change A < (1 <<< n)
  rw [Nat.shiftLeft_eq,one_mul]
  by_contra! t
  obtain ⟨i,hi,h⟩ := Nat.exists_ge_and_testBit_of_ge_two_pow t
  exact (f i h).not_ge hi

def named (f : ℕ → I) (n : ℕ) := (range n).image f

theorem OneTo.named_card (u : OneTo f n) : (named f n).card = n := by
  rw [named,card_image_of_injOn (fun i hi j hj => u i j (mem_range.mp hi) (mem_range.mp hj)),
    card_range]

theorem selection {T : Finset I} (small : n ≤ 11) (s : T ⊆ named f n) :
    ∃ A, A < bit n ∧ sel f A = T := by
  induction T using Finset.induction_on with
  | empty =>
    refine ⟨0,pick_bd (by simp),?_⟩
    simp [sel,pick]
  | @insert a T _ ih =>
    obtain ⟨u,w⟩ := insert_subset_iff.mp s
    obtain ⟨i,h,rfl⟩ := mem_image.mp u
    have l := mem_range.mp h
    obtain ⟨B,b,r⟩ := ih w
    refine ⟨Nat.lor (bit i) B,pick_bd ?_,?_⟩
    · intro j hj
      change ((bit i) ||| B).testBit j = true at hj
      rw [Nat.testBit_or,one_bit,Bool.or_eq_true,decide_eq_true_eq] at hj
      rcases hj with rfl|x
      · exact l
      exact pick_lt b x
    rw [sel_put _ (by omega),r]

theorem sel_agree {f' : ℕ → I} (h : A < bit n) (e : ∀ i, i < n → f i = f' i) :
    sel f A = sel f' A :=
  image_congr (fun _ u => e _ (pick_lt h (mem_pick.mp u).2))

end
end EpsNets3D.Transversals.Eleven
