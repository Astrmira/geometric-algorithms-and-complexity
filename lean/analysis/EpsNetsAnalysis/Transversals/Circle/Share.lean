module

public import EpsNetsAnalysis.Transversals.Circle.Shift

@[expose] public section

namespace EpsNets3D.Transversals.Circle
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I : Type} {a b c u v w : ℝ} {p : I → ℝ} {S : Finset I} {i j k : I}

variable [Fintype I] {x : I → ℝ}

def Share (p : I → ℝ) := ∀ i j, ∃ k, ringCover p k i ∧ ringCover p k j

theorem share (h : Feasible (ringCover p) x) (u : ∑ i, x i < 2) : Share p := by
  intro i j
  by_contra! e
  have r : load (ringCover p) x i + load (ringCover p) x j ≤ ∑ a, x a := by
    rw [load,load,sum_filter,sum_filter,←sum_add_distrib]
    refine sum_le_sum (fun a _ => ?_)
    by_cases g : ringCover p a i
    · simp [g,e a g]
    have b := h.lo a
    by_cases c : ringCover p a j <;> simp [g,c,b]
  linarith [h.hit i,h.hit j]

omit [Fintype I] in
theorem Share.two (s : Share p) (v : Chart p) (i j : I) :
    -2 < shift (p i) (p j) ∧ shift (p i) (p j) < 2 := by
  obtain ⟨k,g,w⟩ := s i j
  exact pair_close (v k i) (v k j) (v i j) g w

theorem Share.span [Nonempty I] (s : Share p) (v : Chart p) :
    ∃ b, ∀ j, arc (p b) (p j) < 2 := by
  let a := Classical.arbitrary I
  obtain ⟨b,_,l⟩ := exists_min_image univ (fun i => shift (p a) (p i)) univ_nonempty
  refine ⟨b,fun j => ?_⟩
  have e := from_shift (v a b) (v a j) (v b j) (l j (mem_univ _))
  have g : arc (p b) (p j) < 4 := by linarith [(s.two v a b).1,(s.two v a j).2]
  have u := s.two v b j
  unfold shift at u
  split at u <;> linarith

theorem Share.single [Nonempty I] (s : Share p) (v : Chart p) : opt (ringCover p) ≤ 1 := by
  obtain ⟨b,l⟩ := s.span v
  obtain ⟨c,_,m⟩ := exists_max_image univ (fun j => arc (p b) (p j)) univ_nonempty
  obtain ⟨i,h,t⟩ := s b c
  have k : shift (p i) (p b) ≤ shift (p i) (p c) := by
    by_contra! u
    have r := from_shift (v i c) (v i b) (v c b) u.le
    rcases opposite (p b) (p c) with o|o
    · linarith [(show Near _ _ from h).close (v i b),(show Near _ _ from t).close (v i c),l c]
    rw [o] at u;exact lt_irrefl _ u
  have f := from_shift (v i b) (v i c) (v b c) k
  have r : Cover (ringCover p) {i} := by
    intro j
    refine ⟨i,mem_singleton_self _,?_⟩
    have n := (show Near _ _ from h).close (v i b)
    have o := (show Near _ _ from t).close (v i c)
    have e := m j (mem_univ _)
    have z := (v b j).le
    change Near (p i) (p j)
    have z' : shift (p i) (p b) + arc (p b) (p j) < 1 := by linarith
    rw [arc_diff (v i b) (v i j) (v b j)] at z'
    unfold shift at n z'
    unfold Near
    split_ifs at n z' <;> first | left;linarith | right;linarith
  exact r.opt_le.trans_eq (card_singleton _)

end
end EpsNets3D.Transversals.Circle
