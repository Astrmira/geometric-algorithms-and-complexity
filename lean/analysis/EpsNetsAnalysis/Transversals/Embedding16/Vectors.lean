module

public import EpsNetsAnalysis.Transversals.Embedding16.Layout
public import EpsNetsAnalysis.Transversals.Embedding16.Separate

@[expose] public section

namespace EpsNets3D.Transversals.Embedding16
noncomputable section
open scoped Classical
open Finset

open Real Packet Tower Nav

variable {A B U X L I J W V Y Z : Type} {k d n m l : ℕ} {H s t p q ξ : ℝ} {r : Rates ξ}

variable [Fintype A] [Fintype B] [Fintype U] [Fintype J] [Fintype W]

variable [DecidableEq B] [DecidableEq A] [Fintype X] [Fintype L]

abbrev Tok (A B J L : Type) := Token (Part A B) J L
abbrev Ask (A B W : Type) [Fintype A] [Fintype B] (T : Model r k X L) := W × Test (Part A B) T

variable (H) (D : Layout A B U J W) (T : Model r k X L)


def localInput (x : Test (Part A B) T) (b : B) (i : Piece A) :=
  privatePair (T.g (x.val.2 (b,i.1))) i.2

def localTest (a : A) (l : L) := place a (H • side (T.E l))

def asks (z : Ask A B W T) : Coordinates A B U → ℝ :=
  pair (common (T.f z.2.val.1))
    (pair ((H^20) • D.outside z.1)
      (fun i => query (H^20) (D.view z.1 i.1) (localInput T z.2 i.1) (tag (D.use z.1 i.1)) i.2))

def singleBlock (b : B) (x : V → ℝ) (i : B × V) :=
  if i.1=b then x i.2 else 0

def front (E : Lens) (w : ℝ) := H • out E + ![w,0,0]

def offers (i : Tok A B J L) : Coordinates A B U → ℝ :=
  let c := D.center i.1.1 i.2.1
  let u := localTest H T i.1.2 i.2.2
  let v := tag i.2.1
  pair (front H (T.E i.2.2) (offset (H^20) c u v)) (pair 0
    (singleBlock i.1.1 (label (H^20) c u v)))

omit [DecidableEq A] in
theorem single_dot [Fintype V] (b : B) (x : V → ℝ) (y : B × V → ℝ) :
    dot (singleBlock b x) y = dot x (fun i => y (b,i)) := by
  rw [dot,Fintype.sum_prod_type,sum_eq_single_of_mem b (mem_univ _)]
  · simp [dot,singleBlock]
  intro j _ e
  simp [singleBlock,e]

theorem front_dot (E : Lens) (w x : ℝ) :
    dot (front H E w) (common x) = H*dot (out E) (common x) + w := by
  rw [front,dot_add_left,dot_scale_left]
  simp [dot,common,Fin.sum_univ_three]

omit [Fintype W] in
theorem offer_dot (i : Tok A B J L) (z : Ask A B W T) :
    dot (offers H D T i) (asks H D T z) =
    H*dot (out (T.E i.2.2)) (common (T.f z.2.val.1)) +
    (offset (H^20) (D.center i.1.1 i.2.1) (localTest H T i.1.2 i.2.2) (tag i.2.1) +
      dot (label (H^20) (D.center i.1.1 i.2.1) (localTest H T i.1.2 i.2.2) (tag i.2.1))
        (query (H^20) (D.view z.1 i.1.1) (localInput T z.2 i.1.1) (tag (D.use z.1 i.1.1)))) := by
  simp only [offers,asks,dot_pair,zero_left,zero_add,front_dot,single_dot,add_assoc]

omit [DecidableEq B] in
theorem test_dot (i : Part A B) (l : L) (x : Test (Part A B) T) :
    H*dot (out (T.E l)) (common (T.f x.val.1)) +
      dot (localTest H T i.2 l) (localInput T x i.1) =
    H*(T.E l).eval (T.f x.val.1) (T.g (x.val.2 i)) := by
  rw [localTest,dot_place,dot_scale_left,←mul_add,←decomposed]
  rfl

end
end EpsNets3D.Transversals.Embedding16
