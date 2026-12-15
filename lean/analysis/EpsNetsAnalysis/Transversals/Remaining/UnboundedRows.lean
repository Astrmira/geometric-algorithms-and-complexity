module

public import EpsNetsAnalysis.Transversals.Remaining.Masks

@[expose] public section
namespace EpsNets3D.Transversals.CheckRows
open Finset
open scoped Classical
noncomputable section

open MixedChecks Splits
section
variable {I : Type} {ℓ : ℕ} [Fintype I] {F : Maps I ℓ} (σ : Rotation (tag F))
  {A B : Finset (Node (Clauses I ℓ))}
variable {q : ℕ}

def RowsAt (A B : Finset (Node (Clauses I ℓ))) (bound : ℕ) :=
  ∃ r : ℕ, bound ≤ r ∧
    (∃ L : (Fin r → Bool) → Choice A, ∃ R : (Fin r → Bool) → Choice B,
      ∀ i j, score (graph σ) (L i) (R j) = 4*Fintype.card (Clauses I ℓ) ↔ i = j) ∧
    ∀ rows, Represents (score (graph σ) (A:=A) (B:=B))
      (4*Fintype.card (Clauses I ℓ)) rows → 2^r ≤ rows.card

theorem of_partners (bound : ℕ) (m : MaxInd (graph σ) (A ∪ B)) (d : Disjoint A B)
    (matched : ∃ S, Partners σ A B S ∧ bound ≤ S.card) :
    RowsAt σ A B bound := by
  obtain ⟨S,p,l⟩ := matched
  obtain ⟨r,e,w,inj,h⟩ := enumerate_edges σ p
  choose s mix first last using fun i => select_mask σ m (h i)
  let L := reading σ (A:=A) w s
  let R := reading σ (A:=B) w (fun i => MixedChecks.flip (s i))
  let top := 4*Fintype.card (Clauses I ℓ)
  have all : ∀ (D : Choice A) (E : Choice B), score (graph σ) D E ≤ top := by
    apply ceiling (graph σ) _ d
    convert m.1 using 1
    ext p; simp
  have agree (D : Choice A) (E : Choice B) (a : score (graph σ) D E = top) :
      L D = R E := by
    obtain ⟨J,b,rfl,rfl,eq⟩ := realize (graph σ) (by
      convert m.1 using 1; ext p; simp) d D E
    obtain ⟨y,sat,code⟩ := to_truth _ b (eq.symm.trans a)
    obtain ⟨x,rfl⟩ := only_extensions σ sat
    unfold L R
    rw [decoded σ _ _ first code,decoded σ _ _ last code]
    funext i
    exact same _ _ _
  have onto (u : Fin r → Bool) :
      ∃ (D : Choice A) (E : Choice B), score (graph σ) D E = top ∧ L D = u := by
    obtain ⟨x,hx⟩ := all_signatures _ _ mix inj u
    obtain ⟨J,b,c,z⟩ := optimum σ x
    exact ⟨pick A J,pick B J,reaches_top _ (by convert m.1 using 1; ext p; simp) d b c,
      (decoded σ _ _ first z).trans hx⟩
  obtain ⟨idmat,cnt⟩ := separate L R all agree onto
  refine ⟨r,l.trans e.le,idmat,?_⟩
  simpa only [Fintype.card_fun,Fintype.card_bool,Fintype.card_fin] using cnt

end

variable {I : Type} [Fintype I] {F : Table I} (σ : Rotation (tag F))
  {A B : Finset (Node (Clauses I))}
variable {q : ℕ}

def RowBound (A B : Finset (Node (Clauses I))) (q : ℕ) := RowsAt σ A B (3*q)

theorem rows_for_split (n : Fintype.card I = 200*q)
    (g : Cross F (4*q)) (v : Cross (reverse F) (4*q))
    (m : MaxInd (graph σ) (A ∪ B)) (d : Disjoint A B)
    (ab : A.card ≤ B.card+1) (ba : B.card ≤ A.card+1) :
    RowBound σ A B q :=
  of_partners σ _ m d (matching σ n g v m d ab ba)

theorem row_family (q : ℕ) (hp : 0 < q) :
    ∃ F : Table (Fin (200*q)),
      Nonempty (Rotation (tag F)) ∧
      (∀ c, Function.Injective (fun i => tag F (c,i))) ∧
      Fintype.card (Clauses (Fin (200*q))) = 57600*q ∧
      Fintype.card (Node (Clauses (Fin (200*q)))) = 9*(57600*q) ∧
      ∀ σ : Rotation (tag F),
        (∃ x, Satisfies (graph σ) x) ∧
        ∀ A B, MaxInd (graph σ) (A ∪ B) → Disjoint A B →
          A.card ≤ B.card+1 → B.card ≤ A.card+1 → RowBound σ A B q := by
  have side := Fintype.card_fin (200*q)
  obtain ⟨F,g,v⟩ := tables (I:=Fin (200*q)) (t:=4*q) (by omega) (by omega)
  have card : Fintype.card (Clauses (Fin (200*q))) = 57600*q := by
    rw [m_count,side]; omega
  refine ⟨F,rotations _,distinct F,card,?_,?_⟩
  · simp only [Node,Occ,Fintype.card_sum,Fintype.card_prod,Fintype.card_bool,Fintype.card_fin,card]
    omega
  · intro σ
    exact ⟨⟨_,extends_bits σ (fun _ => false)⟩,fun _ _ => rows_for_split σ side g v⟩

end
end EpsNets3D.Transversals.CheckRows
