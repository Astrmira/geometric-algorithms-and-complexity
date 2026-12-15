module

public import EpsNetsAnalysis.Transversals.Addresses.Fields
public import Mathlib.Data.Nat.ModEq

@[expose] public section

namespace EpsNets3D.Transversals.Addresses
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n a b : ℕ}

variable {N d : ℕ}

theorem odd_residue (a : ℕ) (u : Odd d) (i : Fin (2^n)) :
    ∃ j : Fin (2^n), (a + d*j.val) % 2^n = i.val := by
  let f : Fin (2^n) → Fin (2^n) := fun j => ⟨_,Nat.mod_lt (a + d*j.val) (by positivity)⟩
  have e : Function.Injective f := by
    intro j k h
    have v : a + d*j.val ≡ a + d*k.val [MOD 2^n] := congrArg Fin.val h
    have w := Nat.ModEq.cancel_left_of_coprime (u.coprime_two_right.pow_right n).symm
      (Nat.ModEq.add_left_cancel' a v)
    unfold Nat.ModEq at w
    rw [Nat.mod_eq_of_lt j.isLt,Nat.mod_eq_of_lt k.isLt] at w
    exact Fin.ext w
  obtain ⟨j,w⟩ := (Fintype.bijective_iff_injective_and_card f).mpr ⟨e,rfl⟩ |>.2 i
  exact ⟨j,congrArg Fin.val w⟩

def progression (a d N : ℕ) : Fin N → Bits := fun i => digits (a+d*i.val)

theorem odd_count (a N : ℕ) (u : Odd d) (i : Fin (2^n)) :
    N / 2^n ≤ #{j : Fin N | lo (progression a d N j) n = i} := by
  obtain ⟨q,hq⟩ := odd_residue a u i
  have b (j : Fin (N / 2^n)) : q.val+2^n*j.val < N := by
    have w := Nat.mul_le_mul_left (2^n) (Nat.succ_le_of_lt j.isLt)
    have l := Nat.mul_div_le N (2^n)
    rw [Nat.mul_succ] at w
    omega
  let f := fun j : Fin (N / 2^n) => (⟨_,b j⟩ : Fin N)
  have v (j) : lo (progression a d N (f j)) n = i := by
    apply Fin.ext
    change low (digits (a + d*(q.val+2^n*j.val))) n = i.val
    rw [low_digits, Nat.mul_add,←Nat.add_assoc,Nat.mul_left_comm d (2^n),
      Nat.add_mul_mod_self_left,hq]
  have inj : Function.Injective f := by
    intro j k e
    have w : q.val+2^n*j.val = q.val+2^n*k.val := congrArg Fin.val e
    exact Fin.ext (Nat.eq_of_mul_eq_mul_left (by positivity) (Nat.add_left_cancel w))
  have s := Finset.card_le_card_of_injOn f (s:=univ)
    (t:={j : Fin N | lo (progression a d N j) n = i})
    (fun j _ => mem_filter.mpr ⟨mem_univ _,v j⟩) inj.injOn
  simpa only [card_univ,Fintype.card_fin] using s

theorem Resolution.odd_blocks (L : Resolution) (a N : ℕ) (u : Odd d)
    (b : Tree × L.Group × L.Label) :
    N / 2^L.len ≤ #{j : Fin N | L.block (progression a d N j) = b} := by
  obtain ⟨i,e⟩ := L.cylinder b
  simpa only [e] using odd_count a N u i

end
end EpsNets3D.Transversals.Addresses
