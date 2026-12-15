module

public import EpsNetsAnalysis.Transversals.Remaining.Cage

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

variable {R n k h : ℕ} {J T : Type} [Fintype J] [Fintype T] (L : Layout R n k h J T)

omit [Fintype T] in
theorem Layout.compare {a b u v : ℤ} (c : a < b)
    (m : u ≤ 4*L.cage.cap) (p : 0 ≤ v) :
    L.factor^2*a+u < L.factor^2*b+v := by
  have z : a+1 ≤ b := by omega
  linarith only [m,p,L.large,mul_le_mul_of_nonneg_left z (_root_.sq_nonneg L.factor)]

theorem Layout.good_step (i : Fin R) (x y : Core n k T) (e : 0 < gain (L.core x) (L.core y)) :
    diff (L.place (.inr x)) (L.place (.inr y)) < diff (L.place (.inl i)) (L.place (.inr y)) := by
  apply monotone_untie
  rw [dist_root,dist_core]
  apply L.compare _ _ (sq_nonneg _)
  · rw [expand];unfold gain at e;linarith
  · linarith only [diff_upper (L.tail x) (L.tail y),L.tail_small x,L.tail_small y]

theorem Layout.bad_step (i : Fin R) (x y : Core n k T) (e : gain (L.core x) (L.core y) < 0) :
    diff (L.place (.inl i)) (L.place (.inr y)) < diff (L.place (.inr x)) (L.place (.inr y)) := by
  apply monotone_untie
  rw [dist_root,dist_core]
  apply L.compare _ _ (sq_nonneg _)
  · rw [expand];unfold gain at e;linarith
  · linarith only [diff_upper (L.cage.root i) (L.tail y),L.cage.root_le i,L.tail_small y]

theorem Layout.beyond (i j : Fin R) (x : Core n k T) :
    diff (L.place (.inl i)) (L.place (.inl j)) < diff (L.place (.inr x)) (L.place (.inl j)) := by
  apply monotone_untie
  rw [dist_internal,diff_symm (L.raw (.inr _)),dist_root]
  have z := L.compare (L.nonzero x) (u:=diff (L.cage.root i) (L.cage.root j))
    (by linarith only [diff_upper (L.cage.root i) (L.cage.root j),L.cage.root_le i,L.cage.root_le j])
    (show 0 ≤ diff (L.cage.root j) (L.tail x) from sq_nonneg _)
  rwa [mul_zero,zero_add] at z

theorem Layout.ordered (i j u : Fin R) (p : delta i j < delta u j) :
    diff (L.place (.inl i)) (L.place (.inl j)) < diff (L.place (.inl u)) (L.place (.inl j)) := by
  apply monotone_untie
  rw [dist_internal,dist_internal]
  exact L.cage.order _ _ _ p

theorem Layout.protected (i u : Fin R) (z : T)
    (a : diff (L.cage.root i) (L.cage.tag z) < diff (L.cage.root u) (L.cage.tag z))
    (t : Check n k) (j : Fin (k+1)) :
    diff (L.place (.inl i)) (L.place (.inr (.inr (t,j,z)))) <
      diff (L.place (.inl u)) (L.place (.inr (.inr (t,j,z)))) := by
  apply monotone_untie
  rw [dist_root,dist_root]
  exact add_lt_add_right a _

end
end EpsNets3D.Transversals.Parametric
