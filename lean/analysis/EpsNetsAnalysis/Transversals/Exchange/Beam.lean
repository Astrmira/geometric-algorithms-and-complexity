module

public import EpsNetsAnalysis.Transversals.Exchange.Independent
public import EpsNetsAnalysis.Transversals.Exchange.Layer

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}

abbrev Pair (H : ℕ) := Fin H × Fin H

def beam (x : Pair H) (J : Finset (Fin n)) :=
  J.image (fun b => (x.1,b,x.2))

def region (H : ℕ) (J : Finset (Fin n)) :=
  univ.biUnion (fun x : Pair H => beam x J)

variable {J K : Finset (Fin n)} {i : Layer H n} {x : Pair H}

theorem beam_mem : i ∈ beam x J ↔ (i.1,i.2.2) = x ∧ i.2.1 ∈ J := by
  rcases i with ⟨a,j,z⟩
  simp [beam,Prod.ext_iff,eq_comm (a:=x.1),eq_comm (a:=x.2)]
  tauto

theorem beam_card (x : Pair H) (J : Finset (Fin n)) : (beam x J).card=J.card :=
  card_image_of_injective _ (fun _ _ e => congrArg (fun z => z.2.1) e)

theorem region_mem : i ∈ region H J ↔ i.2.1 ∈ J := by
  simp [region,beam_mem]

theorem beams (H : ℕ) (J : Finset (Fin n)) :
    Pairwise (fun x y : Pair H => Disjoint (beam x J) (beam y J)) :=
  fun _ _ e => disjoint_left.mpr fun _ f g => e
    ((beam_mem.mp f).1.symm.trans (beam_mem.mp g).1)

theorem regions (H : ℕ) (e : m*(4*l)=n) :
    Pairwise (fun i j => Disjoint (region H (boxes e i).span) (region H (boxes e j).span)) :=
  fun _ _ h => disjoint_left.mpr fun _ u v =>
    disjoint_left.mp (boxes_disjoint e h) (region_mem.mp u) (region_mem.mp v)

theorem quiet_iff (Z : Zone n l) (y : Layer H n → Bool) (x : Pair H) :
    quiet Z y x ↔ ∀ i ∈ beam x Z.span, y i=false := by
  simp [beam,quiet,column]

theorem weak_iff (Z : Zone n l) (y : Layer H n → Bool) (x : Pair H) :
    x ∈ weakCols Z y k ↔ ((beam x Z.mid).filter fun i => y i=true).card < k := by
  have j : Function.Injective (fun b : Fin n => (x.1,b,x.2)) :=
    fun _ _ e => congrArg (fun z => z.2.1) e
  rw [weakCols,mem_filter]
  simp [beam,filter_image,card_image_of_injective _ j,column]
  congr! 3

theorem quiet_dep (Z : Zone n l) (x : Pair H) :
    Depends (beam x Z.span) (fun y => quiet Z y x) := by
  intro y z g
  simp only [quiet_iff]
  exact propext (forall_congr' fun i => forall_congr' fun h => by rw [g i h])

theorem weak_dep (Z : Zone n l) (k : ℕ) (x : Pair H) :
    Depends (beam x Z.mid) (fun y => x ∈ weakCols Z y k) := by
  intro y z h
  have eq : ((beam x Z.mid).filter fun i => y i=true) =
      ((beam x Z.mid).filter fun i => z i=true) :=
    filter_congr fun i v => by rw [h i v]
  simp only [weak_iff,eq]

theorem fails_dep (Z : Zone n l) :
    Depends (region H Z.span) (fun y => fails Z y) := by
  intro y z h
  have e : quiet Z y = quiet Z z := by
    funext i
    exact quiet_dep Z i _ _ (fun a l => h _ (region_mem.mpr (beam_mem.mp l).2))
  dsimp only [fails]
  rw [e]

theorem fails_mono (Z : Zone n l) {y z : Layer H n → Bool}
    (h : ∀ i, y i = true → z i = true) (v : fails Z y) : fails Z z := by
  obtain ⟨U,V,a,b,t⟩ := v
  refine ⟨U,V,a,b,lt_of_le_of_lt (card_le_card ?_) t⟩
  intro x z'
  obtain ⟨r,u⟩ := mem_filter.mp z'
  apply mem_filter.mpr
  refine ⟨r,?_⟩
  rw [quiet_iff] at u ⊢
  intro i e
  exact Bool.eq_false_iff.mpr (fun p => Bool.false_ne_true ((u i e).symm.trans (h i p)))

end
end EpsNets3D.Transversals.Exchange
