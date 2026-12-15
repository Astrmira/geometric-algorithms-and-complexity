module

public import EpsNetsAnalysis.Transversals.Grid.Partition
public import EpsNetsAnalysis.Transversals.Grid.Left
public import EpsNetsAnalysis.Transversals.Grid.Offsets
public import EpsNetsAnalysis.Transversals.Navigation.Cost
public import EpsNetsAnalysis.Transversals.Fusion16.Allocate

@[expose] public section

namespace EpsNets3D.Transversals.Dyadic16
noncomputable section
open scoped Classical
open Finset

open BinaryGrid Grid Nav Fusion16
variable {I J E : Type} {k h q i B x y : ℕ} {s : Bool}

/-- 第二个参数决定是否删去第零层。 -/
def pieces (k : ℕ) (s : Bool) := (labels k).filter (fun r => s = true → 0 < r.1)
abbrev Piece (k : ℕ) (s : Bool) := ↥(pieces k s)
abbrev Square (k : ℕ) := ↥(cells k)
abbrev Start (k : ℕ) := Fin (2^(k-1))

theorem half (p : 1 ≤ k) : 2*2^(k-1) = 2^k := by
  rw [←pow_succ',Nat.sub_add_cancel p]

theorem full (r : Piece k s) : r.val ∈ labels k := (mem_filter.mp r.property).1

theorem drop (r : Piece k true) : 0 < r.val.1 := (mem_filter.mp r.property).2 rfl

theorem first_size (p : 1 ≤ k) :
    4 * Fintype.card (Piece k false) = (k+3)*2^k := by
  rw [Fintype.card_coe,show pieces k false = labels k by ext;simp [pieces]]
  exact labels_card p

theorem other_size (p : 1 ≤ k) :
    4 * Fintype.card (Piece k true) = (k+1)*2^k := by
  have h : (labels k).filter (fun r => r.1=0) =
      (range (2^(k-1))).image (fun a => (0,a,0)) := by
    ext ⟨i,a,b⟩
    cases i <;> simp [mem_labels]; grind
  have g : ((labels k).filter (fun r => r.1=0)).card = 2^(k-1) := by
    rw [h,card_image_of_injective,card_range]
    exact fun _ _ t => (Prod.mk.inj (Prod.mk.inj t).2).1
  have m := card_filter_add_card_filter_not (s:=labels k) (fun r : Label => r.1=0)
  have c : Fintype.card (Piece k true) = ((labels k).filter (fun r => ¬r.1=0)).card := by
    rw [Fintype.card_coe]
    congr 1
    ext
    simp [pieces,Nat.pos_iff_ne_zero]
  rw [g,←c] at m
  have b := labels_card p
  have e := half p
  rw [add_mul] at b ⊢
  omega

theorem square_size (k : ℕ) : Fintype.card (Square k) = (2^k)^2 := by
  rw [Fintype.card_coe]
  simp [cells,sq]

def marks (f : Piece k s → Prop) :=
  (univ.filter f).image (fun r : Piece k s => r.val)

theorem mark_iff (f : Piece k s → Prop) (r : Piece k s) : r.val ∈ marks f ↔ f r := by
  simp [marks,Subtype.val_injective.eq_iff]

def avoid (p : 1 ≤ k) (f : Piece k s → Prop) (u : Start k) : Square k :=
  ⟨cell (marks f) k u,cell_valid _ _ u.isLt (half p).le⟩

theorem start_even (p : 1 ≤ k) (f : Piece k true → Prop) (u : Start k) :
    (avoid p f u).val.1 = 2*(u:ℕ) := by
  have h : (0,(u:ℕ),0) ∉ marks f := by
    intro h
    obtain ⟨r,_,e⟩ := mem_image.mp h
    have a := drop r
    rw [e] at a
    exact Nat.lt_irrefl _ a
  simp [avoid,cell,route,turn,h]

theorem available (p : 1 ≤ k) (f : Piece k s → Prop) (r : Piece k s) :
    (∃ u : Start k, hit k (avoid p f u).val r.val) ↔ ¬f r := by
  have a : fits (2^(k-1)) r.val := (full_x (full r)).trans_eq (half p).symm
  rw [←mark_iff f r,←routes (marks f) (full r) a]
  exact ⟨fun ⟨u,h⟩ => ⟨_,u.isLt,h⟩,fun ⟨u,h,e⟩ => ⟨⟨u,h⟩,e⟩⟩

theorem misses (p : 1 ≤ k) (f : Piece k s → Prop) (r : Piece k s) (u : Start k)
    (g : f r) : ¬hit k (avoid p f u).val r.val :=
  fun a => (available p f r).mp ⟨u,a⟩ g

theorem at_level (q : Square k) {r v : Piece k s}
    (m : hit k q.val r.val) (n : hit k q.val v.val) (e : r.val.1=v.val.1) : r=v := by
  apply Subtype.ext
  refine Prod.ext e (Prod.ext ?_ ?_)
  · have a := m.1
    rw [e] at a
    exact Nat.eq_of_mul_eq_mul_left (by decide) (a.symm.trans n.1)
  have a := m.2
  rw [e] at a
  exact Nat.eq_of_mul_eq_mul_left (by decide) (a.symm.trans n.2)

end
end EpsNets3D.Transversals.Dyadic16
