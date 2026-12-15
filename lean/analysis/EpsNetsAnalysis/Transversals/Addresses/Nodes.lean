module

public import EpsNetsAnalysis.Transversals.Addresses.Decay
public import EpsNetsAnalysis.Transversals.Addresses.Fields

@[expose] public section

namespace EpsNets3D.Transversals.Addresses
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n a b : ℕ}

open Lines.Lattice LocalBall

def origin : Frame := ⟨0,pole,by rw [dist_zero_right,norm_pole]⟩

def rootSlot (t : Tree) : Kid 1 :=
  ((⟨0,by decide⟩,⟨0,by decide⟩),⟨t.val,lt_of_lt_of_le t.isLt (by decide)⟩)

def skip : Kid 1 := ((⟨0,by decide⟩,⟨0,by decide⟩),⟨16,by decide⟩)

def initial := spawn origin (by decide : 0 < 1) ∅ skip

def root (t : Tree) := initial.child (rootSlot t)

theorem root_grid (t : Tree) : Grid (depth 1) (root t).p := by
  apply initial.grid
  intro e
  have a : t.val = 16 := congrArg (fun i : Kid 1 => i.2.val) e
  omega

theorem root_far (t s : Tree) (v : t ≠ s) :
    1 + sep 1 ≤ dist (root s).p (root t).q := by
  apply initial.apart
  exact fun e => v (Fin.ext (congrArg (fun i : Kid 1 => i.2.val) e.symm))

def family (A : Frame) (t : Tree) (n : ℕ) :=
  spawn A (size_pos t n) (table t n) (child t n (digits 0))

def node (t : Tree) (x : Bits) : ℕ → Frame
  | 0 => root t
  | n+1 => (family (node t x n) t n).child (child t n x)

def walk (x : Bits) (n : ℕ) := node (tree x) x n

variable {t : Tree} {x y : Bits}

theorem tree_eq (h : Agree x y (offset t n)) : tree x = tree y :=
  (lo_eq (n:=4)).mpr (h.mono (Nat.le_add_right _ _))

theorem node_eq (h : Agree x y (offset t n)) : node t x n = node t y n := by
  induction n with
  | zero => rfl
  | succ n ih =>
    rw [path_eq] at h
    rw [node,node,ih h.1,h.2]

theorem walk_eq (h : Agree x y (offset (tree x) n)) : walk x n = walk y n := by
  exact (node_eq h).trans (by unfold walk;rw [tree_eq h])

theorem move_p (x : Bits) (n : ℕ) :
    dist (walk x (n+1)).p (walk x n).p ≤ 3 * scale (tree x) n := by
  unfold walk
  rw [node]
  exact (family _ _ _).points _

theorem move_q (x : Bits) (n : ℕ) :
    dist (walk x (n+1)).q (walk x n).q ≤ 7 * scale (tree x) n := by
  unfold walk
  rw [node]
  exact (family _ _ _).moves _

theorem apart_siblings (u : Agree x y (offset (tree x) n))
    (v : ¬Agree x y (offset (tree x) (n+1))) :
    1 + sep (size (tree x) n) ≤ dist (walk y (n+1)).p (walk x (n+1)).q := by
  have e : child (tree x) n y ≠ child (tree x) n x :=
    fun a => v ((path_eq _ _).mpr ⟨u,a.symm⟩)
  unfold walk
  rw [←tree_eq u,node,node,←node_eq u]
  exact (family _ _ _).apart _ _ e

theorem walk_far (v : ¬Agree x y (offset (tree x) n)) :
    1 + 32 * (scale (tree x) n + scale (tree y) n) ≤ dist (walk y n).p (walk x n).q := by
  induction n with
  | zero =>
    have e : tree x ≠ tree y := fun u => v ((lo_eq (n:=4)).mp u)
    change _ ≤ dist (root (tree y)).p (root (tree x)).q
    linarith only [root_far _ _ e,decay_first (tree x),decay_first (tree y),sep_pos 1]
  | succ n ih =>
    by_cases a : Agree x y (offset (tree x) n)
    · have r := apart_siblings a v
      rw [←tree_eq a]
      linarith only [r,decay_next (tree x) n,scale_pos (tree x) (n+1)]
    have m := dist_triangle (walk y n).p (walk y (n+1)).p (walk x n).q
    rw [dist_comm (walk y n).p (walk y (n+1)).p] at m
    linarith only [ih a,m,dist_triangle (walk y (n+1)).p (walk x (n+1)).q (walk x n).q,
      ratio (tree x) n,ratio (tree y) n,move_p y n,move_q x n,
      scale_pos (tree x) n,scale_pos (tree y) n]

end
end EpsNets3D.Transversals.Addresses
