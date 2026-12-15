module

public import EpsNetsAnalysis.Transversals.Remaining.SmallMoves

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

variable {I α : Type} [DecidableEq α] {U K R : Finset α} {ok : Finset α → Prop}
  {s : α → Finset I} {a b t n : ℕ}

def near (K : Finset α) (s : α → Finset I) (x : α) :=
  K.filter fun y => ¬ Disjoint (s y) (s x)

def meeting (s : α → Finset I) (K : Finset α) (v : I) := K.filter fun x => v ∈ s x

structure Family (ok : Finset α → Prop) (s : α → Finset I) (a b : ℕ) : Prop where
  down : ∀ {K R}, ok K → R ⊆ K → ok R
  join : ∀ {K R}, ok K → ok R → Disjoint (K.biUnion s) (R.biUnion s) → ok (K ∪ R)
  size : ∀ {K}, ok K → ∀ x ∈ K, (s x).Nonempty ∧ (s x).card ≤ a
  load : ∀ {K}, ok K → ∀ v, (meeting s K v).card ≤ b

theorem Family.neighbors (h : Family ok s a b) (k : ok K) (r : ok R) {x} (m : x ∈ R) :
    (near K s x).card ≤ a*b := by
  have sub : near K s x ⊆ (s x).biUnion (meeting s K) := by
    intro y q
    obtain ⟨u,v⟩ := mem_filter.mp q
    obtain ⟨z,mz,nz⟩ := not_disjoint_iff.mp v
    exact mem_biUnion.mpr ⟨z,nz,mem_filter.mpr ⟨u,mz⟩⟩
  exact (card_le_card sub).trans ((card_biUnion_le_card_mul _ _ b
    (fun v _ => h.load k v)).trans (Nat.mul_le_mul_right b (h.size r x m).2))

theorem Family.bound (h : Family ok s a b) (k : ok K) (r : ok R) :
    Bounded K R (near K s) (a*b) := by
  refine ⟨fun _ _ => filter_subset _ _,fun _ m => h.neighbors k r m,?_⟩
  intro x m
  refine le_trans (card_le_card ?_) (h.neighbors r k m)
  intro y u
  obtain ⟨my,q⟩ := mem_filter.mp u
  exact mem_filter.mpr ⟨my,fun d => (mem_filter.mp q).2 d.symm⟩

theorem Family.local_bound (h : Family ok s a b) (k : Stable U t ok K) (r : ok R)
    (ru : R ⊆ U) : Local R (near K s) t := by
  intro A sub size
  let X := A.biUnion (near K s)
  have sx : X ⊆ K := by
    intro x m
    obtain ⟨y,_,q⟩ := mem_biUnion.mp m
    exact (mem_filter.mp q).1
  by_contra! bad
  change X.card < A.card at bad
  have dis : Disjoint ((K \ X).biUnion s) (A.biUnion s) := by
    apply disjoint_left.mpr
    intro v m q
    obtain ⟨x,u,bx⟩ := mem_biUnion.mp m
    obtain ⟨y,l,byy⟩ := mem_biUnion.mp q
    exact (mem_sdiff.mp u).2 (mem_biUnion.mpr ⟨y,l,mem_filter.mpr
      ⟨(mem_sdiff.mp u).1,not_disjoint_iff.mpr ⟨v,bx,byy⟩⟩⟩)
  have dj : Disjoint (K \ X) A := by
    apply disjoint_left.mpr
    intro x m q
    obtain ⟨v,mv⟩ := (h.size r x (sub q)).1
    exact disjoint_left.mp dis (mem_biUnion.mpr ⟨x,m,mv⟩) (mem_biUnion.mpr ⟨x,q,mv⟩)
  apply k.stop
  refine ⟨(K \ X) ∪ A,mem_filter.mpr ⟨mem_image.mpr ⟨(X,A),mem_product.mpr
    ⟨menu_spec.mpr ⟨sx,bad.le.trans size⟩,menu_spec.mpr ⟨sub.trans ru,size⟩⟩,rfl⟩,
    ?_,h.join (h.down k.valid sdiff_subset) (h.down r sub) dis⟩⟩
  rw [card_union_of_disjoint dj]
  have w := card_sdiff_add_card_eq_card sx
  omega

theorem Family.compare (h : Family ok s a b) (hd : 2 ≤ a*b)
    (k : Stable U (width (a*b) n) ok K) (r : ok R) (ru : R ⊆ U) :
    quality (a*b) n * (2*R.card) ≤ quality (a*b) n * (a*b*K.card) + K.card :=
  (h.bound k.valid r).charged hd (h.local_bound k r ru)

end
end EpsNets3D.Transversals.Stars
