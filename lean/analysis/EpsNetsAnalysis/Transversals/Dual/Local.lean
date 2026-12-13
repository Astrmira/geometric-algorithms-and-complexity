module

public import EpsNetsAnalysis.Transversals.Dual.Runs
public import EpsNetsAnalysis.TwoB.DSMarked

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.DS
variable {V : Type} {S T A B U : Finset ℝ} {f g : ℝ → V} {x y z : ℝ}

def Local (J : Finset V) (L : ℕ) (M : V → ℝ → Prop) : Prop :=
  Cap J id M M L

variable {J : Finset V} {M : V → ℝ → Prop} {L : ℕ}

theorem from_side (i : ℕ) (J : Finset V) (M : V → ℝ → Prop) (tag : V → ℝ → Bool)
    (b : 4*J.card+1 ≤ ack i 3)
    (t : ∀ S f, Reads J id M M S f → Three (fun x => (f x,tag (f x) x)) S) :
    Local J (104*(i+1)) M := by
  letI : DecidableEq (V × Bool) := fun a b => Classical.propDecidable (a=b)
  intro S T f h w
  let g := fun x => (f x,tag (f x) x)
  have k : (S.image g).card ≤ J.card*2 := by
    have u : S.image g ⊆ J ×ˢ univ := by
      intro y e
      obtain ⟨x,a,rfl⟩ := mem_image.mp e
      exact mem_product.mpr ⟨(h _ a).1,mem_univ _⟩
    simpa using card_le_card u
  have a : Changes S T g := by
    refine ⟨w.1,?_⟩
    intro x p
    obtain ⟨y,r,l,v,u⟩ := w.2 _ p
    exact ⟨y,r,l,fun e => v (congrArg Prod.fst e),u⟩
  have t0 : Three g S := t _ _ h
  have t1 : 2*(S.image g).card+1 ≤ ack i 3 := by omega
  apply (t0.changes a t1).trans
  apply (Nat.mul_le_mul_left (52*(i+1)) k).trans
  nlinarith

theorem Local.single (l : Local J L M) (s : S.image f ⊆ J)
    (e : ∀ x ∈ S, M (f x) x ∧ ∀ y ∈ S, M (f y) x → f y = f x) :
    runs f S ≤ L*J.card+2 := by
  have r : Reads J id M M S f := fun x h => ⟨s (mem_image_of_mem _ h),x,rfl,(e x h).1,
    fun y p j m => j ((e x h).2 _ p m)⟩
  obtain ⟨T,h,v⟩ := optimal f S
  rcases eq_empty_or_nonempty T with d|d
  · subst T; simp at v;omega
  let a := T.min' d
  have m : a ∈ T := min'_mem _ _
  have c : Changes S (T.erase a) f := by
    refine ⟨(erase_subset _ _).trans h.1,?_⟩
    intro y q
    obtain ⟨n,p⟩ := mem_erase.mp q
    have b : a < y := lt_of_le_of_ne (min'_le _ _ p) n.symm
    obtain ⟨x,u,j,_,g⟩ := prev_mem T m b
    obtain ⟨z,w,t,k,i⟩ := h.2 _ u _ p j
    exact ⟨z,w,k,i,fun _ b d => (g _ (mem_of_mem_erase b) d).trans t⟩
  have o := l _ _ f r c
  rw [card_erase_of_mem m] at o
  omega

def labels (M : V → ℝ → Prop) (J : Finset V) (x : ℝ) := J.filter fun j => M j x

theorem Local.double [Fintype V] (l : Local J L M)
    (w : ∀ x ∈ S, (labels M J x).card = 2)
    (e : Set.InjOn (labels M J) ↑S) :
    S.card ≤ 16*(L*J.card+1)+1 := by
  let p : S → ℝ := Subtype.val
  have n : Function.Injective (labels M J ∘ p) := fun x y h =>
    Subtype.ext (e x.property y.property h)
  have u := Cap.pairs l J p (labels M J ∘ p) (fun x => w _ x.property) n
    (by exact Subtype.val_injective)
    (fun _ _ h => ⟨(mem_filter.mp h).1,mem_filter.mp h⟩)
    (fun _ _ a b => mem_filter.mpr ⟨a,b⟩)
  simpa using u

end
end EpsNets3D.Transversals.Dual
