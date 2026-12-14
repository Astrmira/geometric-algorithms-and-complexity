module

public import EpsNetsAnalysis.Transversals.Turns.Axis
public import EpsNetsAnalysis.Transversals.Service.Flat
public import EpsNetsAnalysis.Transversals.Fan.Panel

@[expose] public section

namespace EpsNets3D.Transversals.Turns
noncomputable section
open scoped Classical
open Finset

open Polynomial Real
variable {P Q : ℝ[X]} {x y z a d : ℝ} {b n : ℕ}
  {I J : Type} {U A S : Finset I} {V Y : I → ℝ}


open Service
variable {p q : I}

def Exact (U S : Finset I) (V Y : I → ℝ) (P Q : ℝ[X]) :=
  ∀ x ∈ U,x ∈ S ↔ P.eval (V x)+Q.eval (Y x)<0

theorem Exact.flip (h : Exact U S V Y P Q) : Exact U S Y V Q P :=
  fun x m => by rw [add_comm];exact h x m

theorem Exact.horizontal (h : Exact U S V Y P Q) :
    Exact U S (fun p => -V p) Y (reflect P) Q :=
  fun x m => by rw [value];exact h x m

theorem Exact.vertical (h : Exact U S V Y P Q) :
    Exact U S V (fun p => -Y p) P (reflect Q) :=
  h.flip.horizontal.flip

theorem only_one (h : Exact U S V Y P Q) (s : A ⊆ U) (r : A ⊆ S)
    (p : constant P) (e : Increasing A Y Q) : Flat U V Y S A := by
  rw [rectangle]
  refine ⟨s,?_⟩
  rintro x l _ _ ⟨j,m,k⟩ ⟨i,y,t⟩
  apply (h _ l).mpr
  rw [p (V x) (V j)]
  apply lt_of_le_of_lt _ ((h j (s m)).mp (r m))
  apply add_le_add_right
  rcases e with ⟨a,b,u,v⟩|e
  · exact v.monotoneOn ⟨(u i y).1.trans t,k.trans (u j m).2⟩ (u j m) k
  exact (e _ _).le

theorem block (h : Exact U S V Y P Q) (s : A ⊆ U) (r : A ⊆ S)
    (p : P.natDegree ≤ b) (q : Q.natDegree ≤ b)
    (v : Rising A V P) (u : Rising A Y Q) : Fan.Piece U V Y b S A := by
  obtain ⟨a,d,t,l⟩ := v
  obtain ⟨c,e,y,w⟩ := u
  let F : Vander.Panel b := ⟨P,Q,a,d,c,e,p,q,l,w⟩
  exact ⟨F,fun _ j v => (h _ j).mpr v.2.2,s,
    fun _ m => ⟨t _ m,y _ m,(h _ (s m)).mp (r m)⟩⟩

def TypeOf (U : Finset I) (V Y : I → ℝ) (b : ℕ) :=
  either (Flat U V Y) (Fan.Piece U V Y b)

theorem one (h : Exact U S V Y P Q) (s : A ⊆ U) (r : A ⊆ S)
    (p : P.natDegree ≤ b) (q : Q.natDegree ≤ b)
    (v : Increasing A V P) (u : Increasing A Y Q) : TypeOf U V Y b S A := by
  rcases v with v|v
  · rcases u with u|u
    · exact .inr (block h s r p q v u)
    exact .inl (only_one h.flip s r u (.inl v)).swap
  exact .inl (only_one h s r v u)

end
end EpsNets3D.Transversals.Turns
