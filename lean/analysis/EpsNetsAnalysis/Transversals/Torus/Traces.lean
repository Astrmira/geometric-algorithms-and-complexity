module

public import EpsNetsAnalysis.Transversals.Torus.Density
public import EpsNetsAnalysis.Transversals.Hyperbolic.Cost

@[expose] public section

namespace EpsNets3D.Transversals.Torus
noncomputable section
open scoped Classical
open Finset


open Nav Hyp
variable {m r k l : ℕ} {x y a b c d A B : ℝ}

variable {i j : DualNode m}

def allPoints (m : ℕ) : Finset (Space 4) :=
  (univ : Finset (Leaf m × Leaf m)).image (fun t => point t.1 t.2)

def members (m : ℕ) (p : Space 4) : Finset (DualNode m) :=
  univ.filter fun i => 1 < inner ℝ (normal i) p

def targets (m r : ℕ) := (allPoints m).filter fun p => r ≤ (members m p).card

abbrev Heavy (m r : ℕ) := ↥(targets m r)
def demand (m r : ℕ) (i : DualNode m) (t : Heavy m r) := 1 < inner ℝ (normal i) t.val

theorem support (x y : Leaf m) :
    members m (point x y) = univ.filter (fun i => nodeCovers i x y) := by
  ext i
  simp [members,iff_mark]

theorem row (t : Heavy m r) : ∃ x y : Leaf m,t.val = point x y := by
  obtain ⟨⟨x,y⟩,_,h⟩ := mem_image.mp (mem_filter.mp t.property).1
  exact ⟨x,y,h.symm⟩

theorem heavy (t : Heavy m r) : r ≤ (univ.filter (fun i => demand m r i t)).card :=
  (mem_filter.mp t.property).2

theorem possible (o : 2 ≤ r) (m : ℕ) : Solvable (demand m r) := by
  intro t
  obtain ⟨i,h⟩ := card_pos.mp ((show 0 < r by omega).trans_le (heavy t))
  exact ⟨i,(mem_filter.mp h).2⟩

theorem caps (m r : ℕ) :
    Caps (demand m r) Level normal (fun t => t.val) := by
  refine ⟨injective _,exterior,Subtype.val_injective,?_,fun _ _ h => h,?_,fun _ _ h => dense_level h⟩
  · intro t
    obtain ⟨x,y,e⟩ := row t
    rw [e,unit]
  intro i t h
  obtain ⟨x,y,e⟩ := row t
  unfold demand at h
  rw [e,iff_mark] at h
  rw [e]
  exact (marks i x y).2 h

theorem number (m : ℕ) : Fintype.card (DualNode m) = (m+2)*4^m := by
  rw [Fintype.card_prod,Fintype.card_fin,Fintype.card_fun,Fintype.card_fin,Fintype.card_fin]

theorem lower (o : 2 ≤ r) (n : m+2=3*(r-1)) :
    Fintype.card (DualNode m) ≤ 2*opt (demand m r) := by
  obtain ⟨S,e,g⟩ := (possible o m).attains
  by_contra! w
  have u : 3*(r-1)*4^m < 2*Sᶜ.card := by
    rw [card_compl,g,←n,←number]
    omega
  obtain ⟨x,y,h,b⟩ := pach_tardos_lemma_2_1 m r (by omega) Sᶜ u
  have v : point x y ∈ targets m r := by
    apply mem_filter.mpr
    refine ⟨mem_image.mpr ⟨(x,y),mem_univ _,rfl⟩,?_⟩
    rw [support]
    exact h
  obtain ⟨i,t,l⟩ := e ⟨_,v⟩
  exact mem_compl.mp (b (mem_filter.mpr ⟨mem_univ _,(iff_mark i x y).mp l⟩)) t

theorem many (o : 2 ≤ r) (n : m+2=3*(r-1)) (j : DualNode m) :
    r ≤ (univ.filter (fun i => Level i j)).card := by
  rw [count]
  have h : m+1 ≤ 4^m := by
    clear n j
    induction m with
    | zero => simp
    | succ m ih => rw [pow_succ];omega
  omega

end
end EpsNets3D.Transversals.Torus
