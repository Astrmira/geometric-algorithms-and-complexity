module

public import EpsNetsAnalysis.Transversals.Rows.Sweep
public import EpsNetsAnalysis.Transversals.Rows.Control

@[expose] public section

namespace EpsNets3D.Transversals.Rows
noncomputable section
open scoped Classical
open Finset

open Real
variable {I X T : Type} [LinearOrder T] {S U V W : Finset I} {F G : I → X → Prop}
  {w : I → ℝ} {f : X → T} {y : X → ℕ} {lo hi : I → ℕ} {s t a b c : ℝ} {m n r k p : ℕ}


def rect (F : I → X → Prop) (y : X → ℕ) (lo hi : I → ℕ) (i : I) (x : X) :=
  F i x ∧ lo i ≤ y x ∧ y x ≤ hi i

def group (F : I → X → Prop) (y : X → ℕ) (z : I → ℕ) (i : I) (x : X) :=
  F i x ∧ y x=z i

theorem Intervals.grouped (h : Intervals F f) (y : X → ℕ) (z : I → ℕ) :
    Intervals (group F y z) (fun x => toLex (y x,f x)) := by
  rintro i x u v a b ⟨c,d⟩ ⟨e,g⟩
  simp only [Prod.Lex.toLex_le_toLex,d,g] at a b
  have t : y u=z i := by omega
  rw [t] at a b
  exact ⟨h i x u v (a.resolve_left (lt_irrefl _)).2
    (b.resolve_left (lt_irrefl _)).2 c e,t⟩

def block (m : ℕ) {J : Type} (y : J → ℕ) (i : J) := y i / m
def offset (m : ℕ) {J : Type} (y : J → ℕ) (i : J) := y i % m
def rev (m : ℕ) {J : Type} (y : J → ℕ) (i : J) := m-1-y i % m

theorem same_block {i j : ℕ} (h : i/m=j/m) : i ≤ j ↔ i%m ≤ j%m := by
  have v := Nat.mod_add_div i m
  rw [h] at v
  have w := Nat.mod_add_div j m
  omega

def crosses (m : ℕ) (lo hi : I → ℕ) (i : I) := block m lo i < block m hi i

def inner (m : ℕ) (F : I → X → Prop) (y : X → ℕ) (lo hi : I → ℕ) :=
  rect F (block m y) (fun i => block m lo i + 1) (fun i => block m hi i - 1)
def localRect (m : ℕ) (F : I → X → Prop) (y : X → ℕ) (lo hi : I → ℕ) :=
  rect (group F (block m y) (block m lo)) (offset m y) (offset m lo) (offset m hi)
def first (m : ℕ) (F : I → X → Prop) (y : X → ℕ) (lo : I → ℕ) :=
  suffix (group F (block m y) (block m lo)) (offset m lo) (offset m y)
def last (m : ℕ) (F : I → X → Prop) (y : X → ℕ) (hi : I → ℕ) :=
  suffix (group F (block m y) (block m hi)) (rev m hi) (rev m y)

variable {i : I} {x : X}

theorem inner_sub (a : crosses m lo hi i) (u : inner m F y lo hi i x) :
    rect F y lo hi i x := by
  simp only [inner,rect,block] at u
  unfold crosses block at a
  exact ⟨u.1,(Nat.lt_of_div_lt_div u.2.1).le,
    (Nat.lt_of_div_lt_div (show y x/m < hi i/m from lt_of_le_of_lt u.2.2 (Nat.sub_lt (Nat.zero_lt_of_lt a) (by decide)))).le⟩

theorem local_sub (a : block m lo i = block m hi i) (u : localRect m F y lo hi i x) :
    rect F y lo hi i x := by
  simp only [localRect,rect,group,offset,block] at u
  exact ⟨u.1.1,(same_block u.1.2.symm).mpr u.2.1,
      (same_block (u.1.2.trans a)).mpr u.2.2⟩

theorem first_sub (a : crosses m lo hi i) (u : first m F y lo i x) :
    rect F y lo hi i x := by
  simp only [first,suffix,group,block,offset] at u
  unfold crosses block at a
  exact ⟨u.1.1,(same_block u.1.2.symm).mpr u.2,
    (Nat.lt_of_div_lt_div (u.1.2.trans_lt a)).le⟩

theorem last_sub (p : 0 < m) (a : crosses m lo hi i) (u : last m F y hi i x) :
    rect F y lo hi i x := by
  simp only [last,suffix,group,block,rev] at u
  unfold crosses block at a
  have q := Nat.mod_lt (y x) p
  have r := Nat.mod_lt (hi i) p
  exact ⟨u.1.1,(Nat.lt_of_div_lt_div (a.trans_eq u.1.2.symm)).le,
    (same_block u.1.2).mpr (by omega)⟩


end
end EpsNets3D.Transversals.Rows
