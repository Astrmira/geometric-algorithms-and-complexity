module

public import EpsNetsAnalysis.Transversals.Addresses.Schedule
public import EpsNetsAnalysis.Transversals.LocalBall.Branch

@[expose] public section

namespace EpsNets3D.Transversals.Addresses
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n a b : ℕ}

open Lines.Lattice LocalBall

variable (t : Tree) (n : ℕ)

def table : Finset (Site (size t n)) := (hard (size_pos t n)).choose

theorem table_hard : Hard (table t n) := (hard (size_pos t n)).choose_spec

def indexSites : Fin (2^base t n) ≃ Site (size t n) :=
  Fintype.equivOfCardEq (by
    rw [Fintype.card_fin,site_count (size_pos t n),base,pow_add]
    rfl)

def label (x : Bits) := indexSites t n (lo (shift x (offset t n)) (base t n))

def word (x : Bits) := shift x (offset t n + base t n)

def child (x : Bits) : Kid (size t n) :=
  (label t n x,hi (word t n x) (32*size t n))

variable {x y : Bits}

theorem child_eq : child t n x = child t n y ↔
    Agree (shift x (offset t n)) (shift y (offset t n)) (width t n) := by
  simp only [child,Prod.mk.injEq,label,Equiv.apply_eq_iff_eq,lo_eq,hi_eq,
    width,agree_add (m:=base t n),shift_twice,word]

theorem path_eq : Agree x y (offset t (n+1)) ↔
    Agree x y (offset t n) ∧ child t n x = child t n y := by
  rw [offset_next,agree_add,child_eq]

theorem zero_after (i : ℕ) (e : i < 2^offset t n) :
    child t n (digits i) = child t n (digits 0) := by
  rw [child_eq]
  intro j _
  have h := e.trans_le (Nat.pow_le_pow_right (by decide) (Nat.le_add_right _ j))
  simp [shift,digits,Nat.div_eq_of_lt h]

namespace Resolution

variable (L : Resolution)

abbrev Group := Fin (2^used L.t L.n) × Fin (2^L.r)
abbrev Label := Site (size L.t L.n)
abbrev Line := Axis (size L.t L.n)
def past (x : Bits) := lo (shift x 4) (used L.t L.n)
def tailNo (x : Bits) := lo (word L.t L.n x) L.r
def group (x : Bits) : L.Group := (L.past x,L.tailNo x)
def siteNo (x : Bits) : L.Label := label L.t L.n x
def block (x : Bits) : Tree × L.Group × L.Label := (tree x,L.group x,L.siteNo x)

theorem past_eq : (tree x = tree y ∧ L.past x = L.past y) ↔
    Agree x y (offset L.t L.n) := by
  rw [offset,agree_add]
  exact and_congr (lo_eq (n:=4)) lo_eq

theorem block_eq : L.block x = L.block y ↔ Agree x y L.len := by
  simp only [block,group,Prod.mk.injEq]
  rw [len,agree_add,agree_add (m:=offset L.t L.n), ←L.past_eq]
  simp only [siteNo,label,tailNo,word,Equiv.apply_eq_iff_eq,lo_eq]
  tauto

theorem block_lo : L.block x = L.block y ↔ lo x L.len = lo y L.len :=
  L.block_eq.trans lo_eq.symm

theorem card_group : Fintype.card L.Group = 2^(used L.t L.n + L.r) := by
  rw [Fintype.card_prod,Fintype.card_fin,Fintype.card_fin,pow_add]

theorem card_all : Fintype.card (Tree × L.Group × L.Label) = 2^L.len := by
  rw [Fintype.card_prod,Fintype.card_prod,L.card_group,site_count (size_pos L.t L.n),
    Fintype.card_fin,L.length_eq,z,pow_add 2 (4+expn _ _),pow_add 2 4,pow_add 2 (used _ _ + _)]
  simp only [pow_add]
  unfold size
  ring

theorem blocks_surj : Function.Surjective L.block := by
  let f : Fin (2^L.len) → Tree × L.Group × L.Label := fun i => L.block (digits i.val)
  have v : Function.Injective f := by
    intro i j e
    have w := L.block_lo.mp e
    simpa only [lo_digits] using w
  have e : Fintype.card (Fin (2^L.len)) = Fintype.card (Tree × L.Group × L.Label) := by
    rw [L.card_all,Fintype.card_fin]
  intro b
  obtain ⟨i,h⟩ := (Fintype.bijective_iff_injective_and_card f).mpr ⟨v,e⟩ |>.2 b
  exact ⟨_,h⟩

theorem cylinder (b : Tree × L.Group × L.Label) :
    ∃ i : Fin (2^L.len), ∀ x, L.block x = b ↔ lo x L.len = i := by
  obtain ⟨y,rfl⟩ := L.blocks_surj b
  exact ⟨_,fun _ => L.block_lo⟩

def query (g : L.Group) (j : L.Line) : Test (size L.t L.n) :=
  .inr ⟨j,⟨L.r,Nat.lt_succ_of_le L.ok⟩,hi (digits g.2.val) L.r⟩

theorem query_iff (g : L.Group) (j : L.Line) (x : Bits) :
    hit (table L.t L.n) (L.query g j) (child L.t L.n x) ↔
    L.siteNo x ∈ line j ∩ table L.t L.n ∧ L.tailNo x = g.2 := by
  change (_ ∈ _ ∧ high (word L.t L.n x) (32*size L.t L.n) /
    2^(32*size L.t L.n-L.r) = high (digits g.2.val) L.r) ↔ _
  rw [high_read _ L.ok,high_eq,←lo_eq,lo_digits]
  rfl

end Resolution

end
end EpsNets3D.Transversals.Addresses
