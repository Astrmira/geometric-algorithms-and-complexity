module

public import EpsNetsAnalysis.Transversals.Remaining.GlobalCell
public import EpsNetsAnalysis.Transversals.Remaining.RowDistinct

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ} {V E T : Type} [Fintype V] [Fintype E]
variable (G : Cubic V E) (D : Bundle E T g)

variable {S : Finset (Row E T g)} (m : S.card < g) (a : ∀ r ∈ S, Active (matrix G D) S r)

def host : Socket g → Panel g
  | .inl j => .inl j
  | .inr (i,_) => .inr i

theorem socket_owner {e f : E} {q : Socket g} {l : Panel g} {i : Pin}
    (p : stripe G D e l i = plug D f q) : e=f ∧ l=host q := by
  have v (z : Socket g) (h : plug (V:=V) D e z = plug D f q) :
      e=f ∧ host z = host q := ⟨(plug_eq D h).1,congrArg host (plug_eq D h).2⟩
  rcases l with j|u
  · fin_cases i
    · exact (front_plug G D e f j q p).elim
    · exact (back_plug G D e f j q p).elim
    exact v (.inl j) p
  fin_cases i
  · cases p
  · exact v (.inr (u,true)) p
  exact v (.inr (u,false)) p

include m a

theorem private_slot {e : E} {l : Panel g} {i : Pin} (q : Socket g)
    (o : l=host q) (p : stripe G D e l i = plug D e q) :
    ¬Shared (matrix G D) S (.inl (e,l)) i := by
  rintro ⟨⟨f,t⟩|⟨t,u⟩,b,n,j,h⟩
  · have v := socket_owner G D (e:=f) (l:=t) (i:=j) (h.trans p)
    exact n (congrArg Sum.inl (Prod.ext v.1 (v.2.trans o.symm)))
  exact global_empty G D m a t u b

theorem no_load (e : E) (u : Fin (2*g)) : Sum.inl (e,Sum.inr u) ∉ S := by
  intro b
  obtain ⟨i,n,h⟩ := active_away (a _ b) 0
  fin_cases i
  · exact n rfl
  · exact private_slot G D m a (.inr (u,true)) rfl (e:=e) (i:=1) rfl h
  exact private_slot G D m a (.inr (u,false)) rfl (e:=e) (i:=2) rfl h

theorem require_link {e : E} {j : Fin (2*g+1)} (t : Sum.inl (e,Sum.inl j) ∈ S) :
    Shared (matrix G D) S (.inl (e,.inl j)) 0 ∧
    Shared (matrix G D) S (.inl (e,.inl j)) 1 := by
  have z := private_slot G D m a (.inl j) (l:=.inl j) rfl (e:=e) (i:=2) rfl
  constructor
  · obtain ⟨i,n,h⟩ := active_away (a _ t) 1
    fin_cases i
    · exact h
    · exact (n rfl).elim
    exact (z h).elim
  obtain ⟨i,n,h⟩ := active_away (a _ t) 0
  fin_cases i
  · exact (n rfl).elim
  · exact h
  exact (z h).elim

end
end EpsNets3D.Transversals.LongGap
