module

public import EpsNetsAnalysis.Transversals.Circle.Walk
public import EpsNetsAnalysis.Transversals.Circle.Cycle

@[expose] public section

namespace EpsNets3D.Transversals.Circle
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I : Type} {a b c u v w : ℝ} {p : I → ℝ} {S : Finset I} {i j k : I}

variable {T : Jumps p} {r n : ℕ}

def past (T : Jumps p) (S : Finset I) (y : I) :=
  S.filter fun i => T.before i y

structure Track (T : Jumps p) (S : Finset I) (r : ℕ) : Prop where
  cycle : Cycle T.jump S
  pos : 0 < r
  many : ∀ i, (past T S i).card = r
  distance : ∑ i ∈ S,T.len i = 6*(r:ℝ)

theorem track [Fintype I] [Nonempty I] (T : Jumps p) : ∃ S r, Track T S r := by
  obtain ⟨S,z⟩ := cycle T.jump
  obtain ⟨i,u⟩ := z.ne
  have v : i ∈ past T S i := mem_filter.mpr ⟨u,show arc (p i) (p i) < T.len i from
    by rw [arc_self];linarith [T.one i]⟩
  have a (j : I) : 6*((past T S j).card:ℝ) = ∑ k ∈ S,T.len k := z.average p T.chart j
  refine ⟨S,_,z,card_pos.mpr ⟨i,v⟩,fun j => ?_,(a i).symm⟩
  exact Nat.cast_injective (R:=ℝ) (mul_left_cancel₀ (by norm_num : (6:ℝ) ≠ 0)
    ((a j).trans (a i).symm))

theorem Track.cap (h : Track T S r) (k : I) :
    (S.filter (ringCover p k)).card ≤ r := by
  rcases (S.filter (ringCover p k)).eq_empty_or_nonempty with e|e
  · simp [e]
  obtain ⟨y,u,v⟩ := exists_max_image _ (fun i => shift (p k) (p i)) e
  apply le_trans _ (h.many y).le
  apply card_le_card
  intro i b
  obtain ⟨a,t⟩ := mem_filter.mp b
  exact mem_filter.mpr ⟨a,T.early t (mem_filter.mp u).2 (v i b)⟩

theorem Track.fractional [Fintype I] (h : Track T S r)
    {x : I → ℝ} (a : Feasible (ringCover p) x) :
    (S.card:ℝ) ≤ (∑ i,x i)*r := by
  have g := a.test (y:=pick S) (fun i => by unfold pick;split <;> norm_num)
  rw [pick_sum] at g
  rw [sum_mul]
  refine g.trans (sum_le_sum (fun i _ => mul_le_mul_of_nonneg_left ?_ (a.lo i)))
  have e : load (rev (ringCover p)) (pick S) i = ((S.filter (ringCover p i)).card:ℝ) := by
    rw [load]
    unfold pick
    rw [sum_boole]
    congr 2
    ext j
    rw [mem_filter,mem_filter,mem_filter]
    exact ⟨fun ⟨⟨_,a⟩,b⟩ => ⟨b,a⟩,fun ⟨a,b⟩ => ⟨⟨mem_univ _,b⟩,a⟩⟩
  rw [e]
  exact Nat.cast_le.mpr (h.cap i)

theorem Track.walk_sum (h : Track T S r) (n : ℕ) :
    (∑ i ∈ S, T.walk i n) = 6*n*(r:ℝ) := by
  induction n with
  | zero => simp [Jumps.walk]
  | succ n ih =>
    simp only [Jumps.walk,sum_add_distrib,h.distance,Nat.cast_add,Nat.cast_one]
    rw [h.cycle.stable (fun i => T.walk i n),ih]
    ring

theorem Track.fewer (h : Track T S r) (e : n < opt (ringCover p)) : n*r < S.card := by
  have g : ∑ i ∈ S,T.walk i n < ∑ _ ∈ S, (6:ℝ) :=
    sum_lt_sum_of_nonempty h.cycle.ne (fun i _ => T.under i e)
  rw [h.walk_sum,sum_const,nsmul_eq_mul] at g
  have m : (n:ℝ)*r < S.card := by linarith
  exact_mod_cast m

end
end EpsNets3D.Transversals.Circle
