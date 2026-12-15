module

public import EpsNetsAnalysis.Transversals.Proof19.PackedSearch

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Packing
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {n i j t a h : ℕ} {S : Finset ℕ} {e : List ℕ} {G : List (List ℕ)}

def family (n : ℕ) (G : List (List ℕ)) (i : Fin n) (j : Fin G.length) :=
  i.val ∈ G.get j

theorem lower {w : ℕ} (v : n = w+h) (b : pass w G h [] t = true)
    {A : Finset (Fin n)} (p : Cover (family n G) A) : t < A.card := by
  let S := A.image Fin.val
  have u : Hits S G := by
    intro e he
    obtain ⟨j,rfl⟩ := List.get_of_mem he
    obtain ⟨i,y,z⟩ := p j
    exact ⟨_,z,mem_image_of_mem _ y⟩
  by_contra! l
  apply ruled u _ _ b
  · intro i z
    obtain ⟨j,_,rfl⟩ := mem_image.mp z
    exact Or.inl (v ▸ j.isLt)
  exact (card_le_card inter_subset_right).trans (card_image_le.trans l)

def legal (n k : ℕ) (G : List (List ℕ)) :=
  G.all fun e => (e.all (fun i => decide (i<n))) && decide e.Nodup && e.length == k

theorem legal_card {k : ℕ} (v : legal n k G = true) (j : Fin G.length) :
    (req (family n G) j).card = k := by
  have u := List.all_eq_true.mp v _ (G.get_mem j)
  simp only [Bool.and_eq_true, List.all_eq_true,decide_eq_true_eq,beq_iff_eq] at u
  have w : (req (family n G) j).image Fin.val = (G.get j).toFinset := by
    ext i
    rw [mem_image,List.mem_toFinset]
    constructor
    · rintro ⟨a,b,rfl⟩
      exact (mem_req (i:=a) (R:=family n G) (j:=j)).mp b
    intro p
    exact ⟨⟨i,u.1.1 _ p⟩,mem_req.mpr p,rfl⟩
  rw [←card_image_of_injective _ Fin.val_injective,w,List.toFinset_card_of_nodup u.1.2,u.2]

def accepts (n : ℕ) (G : List (List ℕ)) (L : List ℕ) :=
  G.all fun e => L.any (fun i => decide (i<n) && e.contains i)

theorem upper {L : List ℕ} (y : accepts n G L = true) :
    ∃ A, Cover (family n G) A ∧ A.card ≤ L.length := by
  let A : Finset (Fin n) := univ.filter fun i => i.val ∈ L
  refine ⟨A,?_,?_⟩
  · intro j
    obtain ⟨i,u,v⟩ := List.any_eq_true.mp (List.all_eq_true.mp y _ (G.get_mem j))
    simp at v
    exact ⟨⟨i,v.1⟩,mem_filter.mpr ⟨mem_univ _,u⟩,v.2⟩
  rw [← card_image_of_injective _ Fin.val_injective]
  refine (card_le_card ?_).trans (List.toFinset_card_le (l:=L))
  intro i u
  obtain ⟨a,b,rfl⟩ := mem_image.mp u
  exact List.mem_toFinset.mpr (mem_filter.mp b).2

theorem optimum {L : List ℕ} {w : ℕ} (v : n = w+h) (b : pass w G h [] t = true)
    (y : accepts n G L = true) (u : L.length = t+1) :
    opt (family n G) = t+1 := by
  obtain ⟨A,p,z⟩ := upper y
  obtain ⟨B,s,m⟩ := p.solvable.attains
  exact le_antisymm (p.opt_le.trans (z.trans_eq u)) ((lower v b s).trans_eq m)

end
end EpsNets3D.Transversals.Hard.Packing
