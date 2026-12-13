module

public import EpsNetsAnalysis.Transversals.Circle.Jump

@[expose] public section

namespace EpsNets3D.Transversals.Circle
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I : Type} {a b c u v w : ℝ} {p : I → ℝ} {S : Finset I} {i j k : I}

variable {T : Jumps p} {r n : ℕ}

def Jumps.len (T : Jumps p) (i : I) := arc (p i) (p (T.jump i))

def Jumps.before (T : Jumps p) (i j : I) := arc (p i) (p j) < T.len i

theorem Jumps.one (T : Jumps p) (i : I) : 1 ≤ T.len i :=
  (le_add_of_nonneg_left (T.chart i (T.center i)).le).trans (T.gap _)

theorem Jumps.small (v : T.before i j) :
    arc (p i) (p j) < arc (p i) (p (T.center i)) + 1 := by
  by_contra! g
  exact (T.first i j g).not_gt v

theorem Jumps.near (v : T.before i j) : arc (p i) (p j) < 2 := by
  linarith [Jumps.small v,T.short i]

theorem Jumps.hits (v : T.before i j) : ringCover p (T.center i) j :=
  near_diff (T.chart _ _) (T.chart _ _) (T.chart _ _)
    (by linarith [T.short i,(T.chart i j).le]) (Jumps.small v)

theorem Jumps.early (T : Jumps p) (h : ringCover p k i) (g : ringCover p k j)
    (s : shift (p k) (p i) ≤ shift (p k) (p j)) : T.before i j := by
  rcases short_covered (T.chart _ _) (T.chart _ _) (T.chart _ _) h g s with l|⟨l,t⟩
  · exact l.trans_le (T.one i)
  exact t.trans_le ((add_le_add_left (T.last i k l) _).trans (T.gap i))

def Jumps.buys (T : Jumps p) (i : I) : ℕ → Finset I
  | 0 => ∅
  | n+1 => insert (T.center i) (T.buys (T.jump i) n)

def Jumps.walk (T : Jumps p) (i : I) : ℕ → ℝ
  | 0 => 0
  | n+1 => T.len i + T.walk (T.jump i) n

theorem Jumps.size (T : Jumps p) (i : I) (n : ℕ) : (T.buys i n).card ≤ n := by
  induction n generalizing i with
  | zero => simp [buys]
  | succ n ih => rw [buys];exact (card_insert_le ..).trans (Nat.succ_le_succ (ih _))

theorem Jumps.missed (a : ∀ k ∈ T.buys i n, ¬ ringCover p k j) :
    T.walk i n ≤ arc (p i) (p j) := by
  induction n generalizing i with
  | zero => exact (T.chart i j).le
  | succ n ih =>
    rw [buys] at a
    have e : arc (p i) (p (T.jump i)) ≤ arc (p i) (p j) :=
      le_of_not_gt fun g => a _ (mem_insert_self ..) (Jumps.hits (T:=T) g)
    have b := ih (i:=T.jump i) (fun k u => a _ (mem_insert_of_mem u))
    rw [arc_diff (T.chart i _) (T.chart i _) (T.chart _ _),ite_eq_left e] at b
    rw [walk,len]
    linarith

theorem Jumps.under (T : Jumps p) (i : I) (e : n < opt (ringCover p)) : T.walk i n < 6 := by
  have m : ¬ Cover (ringCover p) (T.buys i n) := fun h => e.not_ge (h.opt_le.trans (T.size i n))
  unfold Cover at m
  push Not at m
  obtain ⟨j,v⟩ := m
  exact (Jumps.missed (T:=T) v).trans_lt (T.chart i j).lt

end
end EpsNets3D.Transversals.Circle
