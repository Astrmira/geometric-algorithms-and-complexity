module

public import EpsNetsAnalysis.Transversals.Proof19.WideRows

@[expose] public section
namespace EpsNets3D.Transversals.Hard.SparseCode
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code Packing
variable {n k m t τ d : ℕ} {F I J : Type} [Field F] [Fintype F] [Fintype I]
  {H : J → Option F ↪ I} {f : Act I} {G : List (List ℕ)}

abbrev Labelling (F : Type) (n : ℕ) (G : List (List ℕ)) :=
  Fin G.length → Option F ↪ Fin n

omit [Field F] in
theorem image_eq {H : Labelling F n G} (v : legal n k G = true)
    (e : table H = family n G) (j : Fin G.length) :
    (row (H j)).image Fin.val = (G.get j).toFinset := by
  have u := List.all_eq_true.mp v _ (G.get_mem j)
  simp only [Bool.and_eq_true, List.all_eq_true,decide_eq_true_eq,beq_iff_eq] at u
  rw [←row_req,e]
  ext i
  rw [mem_image,List.mem_toFinset]
  constructor
  · rintro ⟨a,b,rfl⟩
    exact (mem_req (i:=a) (R:=family n G) (j:=j)).mp b
  intro p
  exact ⟨⟨i,u.1.1 _ p⟩,mem_req.mpr p,rfl⟩

omit [Field F] in
theorem realize (v : legal n k G = true) (z : k = Fintype.card F+1) :
    ∃ H : Labelling F n G, table H = family n G := by
  let U := req (family n G)
  have c (j) : Fintype.card (Option F) = Fintype.card (U j) := by
    rw [Fintype.card_option,Fintype.card_coe]
    exact z.symm.trans (legal_card v j).symm
  let g := fun j => Fintype.equivOfCardEq (c j)
  let H : Labelling F n G := fun j => ⟨fun i => (g j i).val,
    fun _ _ e => (g j).injective (Subtype.ext e)⟩
  refine ⟨H,?_⟩
  funext i j
  apply propext
  constructor
  · intro b
    let _ : DecidableEq (Fin n) := fun _ _ => Classical.propDecidable _
    obtain ⟨x,_,rfl⟩ := mem_image.mp b
    exact (mem_req (R:=family n G) (j:=j)).mp (g j x).property
  intro p
  have y : i ∈ U j := mem_req.mpr p
  obtain ⟨x,h⟩ := (g j).surjective ⟨i,y⟩
  rw [← show H j x = i from congrArg Subtype.val h]
  exact mem_row x

omit [Field F] in
theorem verified {H : Labelling F n G} (v : legal n k G = true) (s : sorted G = true)
    (z : k = Fintype.card F+1) (b : visit k τ t G 0 [] = true)
    (e : table H = family n G) : Fits H τ t := by
  intro A
  let B := A.image G.get
  have u : B ⊆ G.toFinset := by
    intro i y
    obtain ⟨j,_,rfl⟩ := mem_image.mp y
    exact List.mem_toFinset.mpr (G.get_mem _)
  have c : B.card = A.card := card_image_of_injective _ (fun _ _ h =>
    (of_decide_eq_true ((Bool.and_eq_true _ _).mp s).1 : G.Nodup).get_inj_iff.mp h)
  have g : unionRows B = (scope H A).image Fin.val := by
    let _ : DecidableEq (Fin n) := fun _ _ => Classical.propDecidable _
    rw [unionRows,scope,biUnion_image]
    unfold B
    rw [image_biUnion]
    exact biUnion_congr rfl fun j _ => (image_eq v e j).symm
  have r := tested b u
  simpa only [zero_add,c,List.toFinset_nil,empty_union,g,
    card_image_of_injective _ Fin.val_injective,z] using r

end
end EpsNets3D.Transversals.Hard.SparseCode
