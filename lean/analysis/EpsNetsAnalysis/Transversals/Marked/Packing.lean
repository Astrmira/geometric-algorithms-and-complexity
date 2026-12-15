module

public import EpsNetsAnalysis.Transversals.Marked.Layer

@[expose] public section

namespace EpsNets3D.Transversals.Marked
noncomputable section
open scoped Classical
open Finset Ordered

variable {I J κ : Type} [LinearOrder κ] [DecidableEq I]
  {s p l n : ℕ} {f : I → κ} {U V W L R : Finset I} {A : Finset J} {F M : J → Finset I}

variable [DecidableEq J]

def PriceBound (f : I → κ) (M F : J → Finset I) (s p l : ℕ) :=
  ∀ (A : Finset J) (U L V R : Finset I),Layer f M F A U s l → Window f U L V R →
    Shows M A V s l → V.card ≤ 2^p*l → A.card*l ≤ price s p * V.card

omit [DecidableEq J] in
theorem PriceBound.total (h : PriceBound f M F s p l) (g : Layer f M F A U s l) (v : U.card ≤ 2^p*l) :
    A.card*l ≤ price s p * U.card :=
  h A U ∅ U ∅ g ⟨by simp,by simp [Before],by simp [Before]⟩ g.shows v

theorem PriceBound.step (ih : PriceBound f M F s (p+1) l) (ip : PriceBound f M F (s+1) p l) :
    PriceBound f M F (s+1) (p+1) l := by
  intro A U L V R g w b h
  obtain ⟨X,Y,j,d,x,y,r⟩ := bisect f V
    (show V.card ≤ 2*(2^p*l) by rwa [pow_succ',mul_assoc] at h)
  let B := A.filter fun i => l ≤ (M i ∩ L).card
  let C := A.filter fun i => l ≤ (M i ∩ R).card
  let D := A.filter fun i => 4^(s+1)*l ≤ 4*(M i ∩ X).card
  let E := A.filter fun i => 4^(s+1)*l ≤ 4*(M i ∩ Y).card
  have cover : A.card ≤ B.card+(C.card+(D.card+E.card)) := by
    apply four_cover
    intro i u
    simp only [B,C,D,E,mem_filter,u,true_and]
    exact w.assign j (g.large i u)
  have bb : B.card*l ≤ price s (p+1)*V.card := by
    apply ih.total _ h
    exact (g.restrict (filter_subset ..)).left w
      (fun i v => b i (mem_filter.mp v).1) (fun _ v => (mem_filter.mp v).2)
  have cc : C.card*l ≤ price s (p+1)*V.card := by
    apply ih.total _ h
    exact (g.restrict (filter_subset ..)).right w
      (fun i v => b i (mem_filter.mp v).1) (fun _ v => (mem_filter.mp v).2)
  have dd := ip D _ _ _ _ (g.restrict (filter_subset ..)) (w.first j r)
    (fun _ v => (mem_filter.mp v).2) x
  have ee := ip E _ _ _ _ (g.restrict (filter_subset ..)) (w.last j r)
    (fun _ v => (mem_filter.mp v).2) y
  have f := card_union_of_disjoint d
  rw [j] at f
  linarith only [bb,cc,dd,ee,Nat.mul_le_mul_right l cover,
    Nat.mul_le_mul_right V.card (price_recur s p),congrArg (fun n => price (s+1) p * n) f]

theorem marked_packing (a : 0 < l) (g : Layer f M F A U s l)
    (v : U.card ≤ 2^p*l ∨ A.card ≤ 2^p) :
    A.card*l ≤ price s p * U.card := by
  have aux (s p : ℕ) : PriceBound f M F s p l := by
    induction s generalizing p with
    | zero => exact fun _ _ _ _ _ h _ u _ => u.single (h.zero a) _
    | succ s ih =>
      induction p with
      | zero =>
        intro B W _ X _ h _ u r
        rw [pow_zero,one_mul] at r
        exact u.single (h.last_layer u r) _
      | succ p ip => exact (ih _).step ip
  by_cases r : U.card ≤ 2^p*l
  · exact (aux s p).total g r
  exact (Nat.mul_le_mul_right l (v.resolve_left r)).trans ((not_le.mp r).le.trans
    (Nat.le_mul_of_pos_left _ (lt_of_lt_of_le (by decide) (price_pos ..))))

end
end EpsNets3D.Transversals.Marked
